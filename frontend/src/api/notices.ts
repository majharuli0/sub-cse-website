import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { isoToday } from "@/features/updates/dates"
import type { FilterOption, Notice } from "@/features/updates/types"

/** One item of GET /v1/website/notices (only the fields the site reads). */
type ApiNotice = {
  content: {
    slug: string
    title: string
    body?: string | null
    is_pinned: boolean
    published_at: string | null
    category: { slug: string; name: string } | null
    /** Files attached in the CMS's notice editor. */
    media?: { url: string; mime_type: string }[]
  }
  extra: {
    external_url: string | null
    display_date: string | null
    media?: { notice_pdf: { url: string } | null }
  }
}

/** Notices without a category in the CMS still need a filter key. */
const OTHER: FilterOption = { key: "other", label: "Other" }

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }

/** The CMS description (HTML) as plain text: paragraphs, line breaks and list items become new lines. */
function toPlainText(html: string | null | undefined) {
  if (!html) return undefined
  const text = html
    .replace(/<br\s*\/?>|<\/(p|li|h[2-4]|blockquote|tr)>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (entity, code: string) => {
      if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? entity
      const point = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isNaN(point) ? entity : String.fromCodePoint(point)
    })
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
  return text || undefined
}

function toNotice({ content, extra }: ApiNotice): Notice {
  return {
    id: content.slug,
    category: content.category?.slug ?? OTHER.key,
    // The date the office wrote on the notice, else the day it was published (in Bangladesh time).
    date: extra.display_date ?? (content.published_at ? isoToday(new Date(content.published_at)) : null),
    title: content.title,
    description: toPlainText(content.body),
    pinned: content.is_pinned,
    // The "Notice pdf" from the CMS's website screen, else the first PDF attached in the notice editor.
    file:
      extra.media?.notice_pdf?.url ?? content.media?.find((item) => item.mime_type === "application/pdf")?.url ?? null,
    link: extra.external_url ?? undefined,
  }
}

/**
 * Every published notice (pinned first, then newest), plus the categories they use for the filter.
 * There is no public categories endpoint, so the filter is built from the notices themselves.
 */
export async function getNotices() {
  const res = await api.get<{ data: ApiNotice[] }>(ENDPOINTS.NOTICES, { params: { per_page: 100 } })
  const items = res.data.data

  const categories = new Map<string, FilterOption>()
  for (const { content } of items) {
    const category = content.category ? { key: content.category.slug, label: content.category.name } : OTHER
    categories.set(category.key, category)
  }

  return { notices: items.map(toNotice), categories: [...categories.values()] }
}
