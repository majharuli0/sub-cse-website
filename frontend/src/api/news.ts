import api, { type ApiError } from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { isoToday } from "@/features/updates/dates"
import type { FilterOption, ImageRef, NewsStory, NewsStoryPage } from "@/features/updates/types"

type ApiMedia = {
  id: number
  url: string
  mime_type: string
  alt_text: string | null
  width?: number | null
  height?: number | null
}

/** One story from GET /v1/website/news or /v1/website/news/{slug} (only the fields the site reads). */
type ApiNews = {
  content: {
    slug: string
    title: string
    excerpt: string | null
    is_featured: boolean
    published_at: string | null
    categories?: { slug: string; name: string }[]
    featured_media: ApiMedia | null
    /** The story page only: full text (HTML) and the files under "Supporting files". */
    body?: string | null
    media?: ApiMedia[]
  }
  extra: { display_date: string | null }
}

const toImage = (file: ApiMedia, title: string): ImageRef => ({ src: file.url, alt: file.alt_text || title })

function toStory({ content, extra }: ApiNews): NewsStory {
  return {
    slug: content.slug,
    category: content.categories?.[0]?.slug ?? "",
    // The date the office gave the story, else the day it was published (in Bangladesh time).
    date: extra.display_date ?? (content.published_at ? isoToday(new Date(content.published_at)) : null),
    title: content.title,
    excerpt: content.excerpt?.trim() ?? "",
    image: content.featured_media ? toImage(content.featured_media, content.title) : undefined,
    featured: content.is_featured,
  }
}

/**
 * Every published story (newest first), plus the categories they use for the filter. There is no
 * public categories endpoint, so the filter is built from the stories themselves.
 */
export async function getNews() {
  const res = await api.get<{ data: ApiNews[] }>(ENDPOINTS.NEWS, { params: { per_page: 100 } })
  const items = res.data.data

  const categories = new Map<string, FilterOption>()
  for (const { content } of items) {
    const category = content.categories?.[0]
    if (category) categories.set(category.slug, { key: category.slug, label: category.name })
  }

  return { stories: items.map(toStory), categories: [...categories.values()] }
}

/**
 * One story with its full text as plain paragraphs and its photos (the images among "Supporting
 * files"). Null when there is no such published story. A body that only repeats the excerpt is
 * left out, since the page already shows the excerpt as its lead.
 */
export async function getNewsStory(slug: string): Promise<NewsStoryPage | null> {
  try {
    const res = await api.get<{ data: ApiNews }>(ENDPOINTS.NEWS_STORY(slug))
    const story = toStory(res.data.data)
    const { body, media = [], featured_media, title } = res.data.data.content

    const paragraphs = (toPlainText(body) ?? "").split(/\n+/).filter(Boolean)
    const repeatsExcerpt = paragraphs.length === 1 && paragraphs[0] === story.excerpt
    const gallery = media
      .filter((file) => file.mime_type.startsWith("image/") && file.id !== featured_media?.id)
      .map((file) => ({ ...toImage(file, title), width: file.width ?? undefined, height: file.height ?? undefined }))

    return { ...story, body: repeatsExcerpt ? [] : paragraphs, gallery }
  } catch (error) {
    if ((error as ApiError).status === 404) return null
    throw error
  }
}
