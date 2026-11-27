import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { facilitiesPage } from "@/features/about/data/facilities"
import type { FacilitiesPage, Media, PageLink } from "@/features/about/types"

type ApiFile = { url: string; alt_text: string | null; image_position: string | null } | null
type ApiItem = {
  item_type: string
  title: string
  description: string | null
  display_value: string | null
  media?: { image: ApiFile }
}
type ApiFacility = {
  facility_key: string
  section_key: "labs" | "classrooms" | "library" | "transport" | "accommodation" | "campus" | "coming_soon"
  eyebrow: string | null
  title: string
  subtitle: string | null
  description: string | null
  link_label: string | null
  link_url: string | null
  note: string | null
  note_link_label: string | null
  note_link_url: string | null
  availability_status: "available" | "planned" | "under_construction"
  media: { featured: ApiFile; gallery: NonNullable<ApiFile>[] }
  items: ApiItem[]
}

const lines = (html: string | null | undefined) =>
  (toPlainText(html) ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
const photo = (file: ApiFile, alt: string): Media | undefined =>
  file ? { image: { src: file.url, alt: file.alt_text ?? alt, position: file.image_position ?? undefined } } : undefined
const link = (label: string | null, href: string | null): PageLink | undefined =>
  label && href ? { label, href } : undefined

/**
 * The Facilities page from the published facilities: each fills the page section its type names (the first one of a
 * type wins). A section with no published facility keeps the page's built-in text; a missing photo keeps the
 * built-in photo or placeholder.
 */
export function toFacilitiesPage(facilities: ApiFacility[]): FacilitiesPage {
  const page: FacilitiesPage = { ...facilitiesPage }
  const byType = new Map<string, ApiFacility>()
  for (const facility of facilities) if (!byType.has(facility.section_key)) byType.set(facility.section_key, facility)

  const items = (facility: ApiFacility, type: string) => facility.items.filter((item) => item.item_type === type)
  const titles = (facility: ApiFacility, type: string) => items(facility, type).map((item) => item.title)
  const feature = <T extends { eyebrow: string; title: string; paragraphs: string[]; media: Media }>(
    facility: ApiFacility,
    fallback: T
  ): T => ({
    ...fallback,
    eyebrow: facility.eyebrow ?? fallback.eyebrow,
    title: facility.title,
    paragraphs: lines(facility.description),
    media: photo(facility.media.featured, facility.title) ?? fallback.media,
  })
  const note = (facility: ApiFacility) => {
    const target = link(facility.note_link_label, facility.note_link_url)
    return facility.note && target ? { text: facility.note, link: target } : undefined
  }

  const labs = byType.get("labs")
  if (labs && page.labs) {
    const gallery = labs.media.gallery.map((file) => photo(file, labs.title)).filter((media): media is Media => !!media)
    page.labs = {
      ...feature(labs, page.labs),
      labs: titles(labs, "lab_name"),
      photos: gallery.length ? gallery : page.labs.photos,
    }
  }
  const classrooms = byType.get("classrooms")
  if (classrooms && page.classrooms)
    page.classrooms = { ...feature(classrooms, page.classrooms), features: titles(classrooms, "feature") }
  const library = byType.get("library")
  if (library && page.library) {
    page.library = {
      ...feature(library, page.library),
      stats: items(library, "statistic").map((item) => ({ value: item.display_value ?? "", label: item.title })),
      hours: items(library, "opening_hours").map((item) => ({ days: item.title, time: item.display_value ?? "" })),
      link: link(library.link_label, library.link_url) ?? page.library.link,
    }
  }
  const transport = byType.get("transport")
  if (transport && page.transport) {
    page.transport = {
      ...feature(transport, page.transport),
      routes: titles(transport, "route"),
      note: note(transport) ?? page.transport.note,
      link: link(transport.link_label, transport.link_url) ?? page.transport.link,
    }
  }
  const accommodation = byType.get("accommodation")
  if (accommodation && page.accommodation) {
    page.accommodation = {
      ...feature(accommodation, page.accommodation),
      features: titles(accommodation, "feature"),
      note: note(accommodation) ?? page.accommodation.note,
    }
  }
  const campus = byType.get("campus")
  if (campus && page.campus) {
    const fallback = page.campus.spaces
    page.campus = {
      eyebrow: campus.eyebrow ?? page.campus.eyebrow,
      title: campus.title,
      spaces: items(campus, "space").map((item) => ({
        title: item.title,
        description: toPlainText(item.description) ?? "",
        media: photo(item.media?.image ?? null, item.title) ??
          fallback.find((space) => space.title === item.title)?.media ?? { placeholder: item.title },
      })),
    }
  }
  const soon = byType.get("coming_soon")
  if (soon && page.comingSoon) {
    page.comingSoon = {
      ...page.comingSoon,
      eyebrow: soon.eyebrow ?? page.comingSoon.eyebrow,
      title: soon.title,
      subtitle: soon.subtitle ?? "",
      tag: soon.availability_status === "under_construction" ? "Under construction" : "Coming soon",
      media: photo(soon.media.featured, soon.title) ?? page.comingSoon.media,
      items: items(soon, "planned").map((item) => ({
        title: item.title,
        description: toPlainText(item.description) ?? "",
      })),
    }
  }
  return page
}

/** The published facilities, each with its items and photos. */
export async function getFacilitiesPage(): Promise<FacilitiesPage> {
  const list = await api.get<{ data: { facility_key: string }[] }>(ENDPOINTS.FACILITIES, { params: { per_page: 50 } })
  const details = await Promise.all(
    list.data.data.map((facility) =>
      api.get<{ data: ApiFacility }>(ENDPOINTS.FACILITY(facility.facility_key)).then((response) => response.data.data)
    )
  )
  return toFacilitiesPage(details)
}
