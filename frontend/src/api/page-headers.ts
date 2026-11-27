import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"

/** The listing pages whose top and bottom banner text editors change in Admin → Page headers. */
export type PageKey =
  | "about"
  | "facilities"
  | "gallery"
  | "faculty"
  | "staff"
  | "alumni"
  | "news"
  | "events"
  | "notices"
  | "research"
  | "research_labs"
  | "research_projects"

export type PageHeader = {
  eyebrow: string | null
  title: string
  summary: string | null
  banner: { title: string; subtitle: string } | null
  cover: { src: string; alt: string; position?: string } | null
}

type ApiHeader = {
  page_key: PageKey
  eyebrow: string | null
  title: string
  summary: string | null
  banner_title: string | null
  banner_subtitle: string | null
  media: { cover: { url: string; alt_text: string | null; image_position: string | null } | null }
}

export async function getPageHeaders(): Promise<Partial<Record<PageKey, PageHeader>>> {
  const response = await api.get<{ data: ApiHeader[] }>(ENDPOINTS.PAGE_HEADERS)
  return Object.fromEntries(
    response.data.data.map((header) => [
      header.page_key,
      {
        eyebrow: header.eyebrow,
        title: header.title,
        summary: header.summary,
        banner: header.banner_title ? { title: header.banner_title, subtitle: header.banner_subtitle ?? "" } : null,
        cover: header.media.cover
          ? {
              src: header.media.cover.url,
              alt: header.media.cover.alt_text ?? header.title,
              position: header.media.cover.image_position ?? undefined,
            }
          : null,
      },
    ])
  )
}

/** A page's banner keeps its own actions; a page without banner copy may get one from its header. */
type Banner<C> = C extends undefined ? { title: string; subtitle: string } | undefined : C

type Intro = {
  eyebrow: string
  title: string
  summary: string
  image?: { src: string; alt?: string; position?: string }
}

/**
 * A page's hero and bottom banner with the editor's header applied: text the editor set replaces the page's own,
 * a cover photo replaces its photo, and the banner text replaces its banner's title and subtitle.
 */
export function applyPageHeader<I extends Intro, C extends { title: string; subtitle: string } | undefined>(
  header: PageHeader | undefined,
  intro: I,
  cta?: C
): { intro: I; cta: Banner<C> } {
  if (!header) return { intro, cta: cta as Banner<C> }
  return {
    intro: {
      ...intro,
      eyebrow: header.eyebrow ?? intro.eyebrow,
      title: header.title,
      summary: header.summary ?? intro.summary,
      image: header.cover ? { ...intro.image, ...header.cover } : intro.image,
    },
    cta: (header.banner ? { ...(cta ?? {}), ...header.banner } : cta) as Banner<C>,
  }
}
