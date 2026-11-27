import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { aboutPage } from "@/features/about/data/about"
import type { AboutPage, HighlightIcon, Media } from "@/features/about/types"
import { aboutCse, missionPillars, vision as homeVision } from "@/features/home/data/about"
import type { MissionIcon } from "@/features/home/types"

/** The About page plus the homepage blocks that come from Department details. */
export type AboutContent = {
  page: AboutPage
  home: {
    vision: { before: string; highlight: string; after: string }
    pillars: { icon: MissionIcon; title: string; description: string }[]
    aboutCse: { eyebrow: string; title: string; body: string }
  }
}

type ApiFile = { url: string; alt_text: string | null; image_position: string | null } | null
type ApiDepartment = {
  department: { overview: string | null; mission: string | null; vision: string | null }
  presentation: {
    overview_title: string | null
    highlights: { icon: HighlightIcon | null; title: string; description: string | null }[] | null
    facts: { value: string; label: string }[] | null
    vision_highlight: string | null
    vision_note: string | null
    mission_pillars: { icon: MissionIcon | null; title: string; description: string | null }[] | null
    home_about_eyebrow: string | null
    home_about_title: string | null
    home_about_body: string | null
  }
  messages: {
    message_key: string | null
    display_name: string | null
    designation: string | null
    quote: string | null
    body: string | null
    person?: { name: string } | null
    media?: { portrait: ApiFile }
  }[]
  milestones: {
    year: number | null
    year_label: string | null
    title: string
    body: string | null
    media?: { image: ApiFile }
  }[]
}

/** What the About page and homepage showed from their own code; also fills anything the CMS leaves empty. */
export const staticAboutContent: AboutContent = {
  page: aboutPage,
  home: {
    vision: { before: homeVision.before, highlight: homeVision.highlight, after: homeVision.after },
    pillars: missionPillars,
    aboutCse: { eyebrow: aboutCse.eyebrow, title: aboutCse.title, body: aboutCse.body },
  },
}

/** Rich text as one string per paragraph or list item. */
const lines = (html: string | null | undefined) =>
  (toPlainText(html) ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
const filled = <T>(items: T[] | null | undefined): items is T[] => !!items && items.length > 0
const photo = (file: ApiFile, alt: string): Media | undefined =>
  file ? { image: { src: file.url, alt: file.alt_text ?? alt, position: file.image_position ?? undefined } } : undefined

/** "…producing intelligent citizens…" with the chosen words highlighted; the whole vision when they are not in it. */
function splitVision(vision: string, highlight: string | null) {
  const at = highlight ? vision.indexOf(highlight) : -1
  if (!highlight || at < 0) return { before: vision, highlight: "", after: "" }
  return { before: vision.slice(0, at), highlight, after: vision.slice(at + highlight.length) }
}

export function toAboutContent(data: ApiDepartment): AboutContent {
  const fallback = staticAboutContent.page
  const { department, presentation } = data
  const overview = lines(department.overview)
  const missionItems = lines(department.mission)
  const vision = toPlainText(department.vision)?.replace(/\s+/g, " ")
  const message = data.messages.find((item) => item.message_key === "chairman") ?? data.messages[0]
  const messageBody = lines(message?.body)

  const page: AboutPage = {
    ...fallback,
    intro: {
      ...fallback.intro,
      facts: filled(presentation.facts) ? presentation.facts.slice(0, 5) : fallback.intro.facts,
    },
    overview: fallback.overview && {
      ...fallback.overview,
      title: presentation.overview_title ?? fallback.overview.title,
      paragraphs: overview.length ? overview : fallback.overview.paragraphs,
      highlights: filled(presentation.highlights)
        ? presentation.highlights.map((item) => ({
            icon: item.icon ?? "lab",
            title: item.title,
            description: item.description ?? "",
          }))
        : fallback.overview.highlights,
    },
    mission: fallback.mission && {
      vision: vision
        ? {
            ...fallback.mission.vision,
            ...splitVision(vision, presentation.vision_highlight),
            note: presentation.vision_note ?? "",
          }
        : fallback.mission.vision,
      mission: {
        ...fallback.mission.mission,
        items: missionItems.length ? missionItems : fallback.mission.mission.items,
      },
    },
    chairman:
      message && fallback.chairman
        ? {
            ...fallback.chairman,
            quote: message.quote ?? messageBody[0] ?? "",
            paragraphs: message.quote ? messageBody : messageBody.slice(1),
            name: message.display_name ?? message.person?.name ?? fallback.chairman.name,
            role: message.designation ?? "",
            photo:
              photo(message.media?.portrait ?? null, message.display_name ?? "Chairman") ?? fallback.chairman.photo,
          }
        : fallback.chairman,
    history:
      fallback.history && filled(data.milestones)
        ? {
            ...fallback.history,
            note: undefined,
            milestones: data.milestones.map((item) => ({
              year: item.year_label ?? (item.year ? String(item.year) : ""),
              title: item.title,
              body: toPlainText(item.body) ?? "",
              media: photo(item.media?.image ?? null, item.title),
            })),
          }
        : fallback.history,
  }

  const home = staticAboutContent.home
  return {
    page,
    home: {
      vision: vision ? splitVision(vision, presentation.vision_highlight) : home.vision,
      pillars: filled(presentation.mission_pillars)
        ? presentation.mission_pillars.map((item) => ({
            icon: item.icon ?? "idea",
            title: item.title,
            description: item.description ?? "",
          }))
        : home.pillars,
      aboutCse: {
        eyebrow: presentation.home_about_eyebrow ?? home.aboutCse.eyebrow,
        title: presentation.home_about_title ?? home.aboutCse.title,
        body: presentation.home_about_body ?? home.aboutCse.body,
      },
    },
  }
}

export async function getAboutContent(): Promise<AboutContent> {
  const response = await api.get<{ data: ApiDepartment }>(ENDPOINTS.DEPARTMENT)
  return toAboutContent(response.data.data)
}
