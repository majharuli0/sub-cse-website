import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { isoToday } from "@/features/updates/dates"
import type { EventDate, FilterOption, UpdateEvent } from "@/features/updates/types"

/** One item of GET /v1/website/events (only the fields the site reads). */
type ApiEvent = {
  content: {
    slug: string
    title: string
    description?: string | null
    starts_at: string | null
    ends_at: string | null
    venue?: string | null
    registration_url?: string | null
    categories?: { slug: string; name: string }[]
    /** Files attached in the CMS's event editor. */
    media?: { url: string; original_name: string }[]
  }
  extra: {
    summary: string | null
    registration_status: "automatic" | "open" | "closed" | null
    registration_opens_at: string | null
    registration_closes_at: string | null
    action_label: string | null
    action_url: string | null
  }
  /** Rows such as "Registration: Open now", "Classes start: 12 Jan 2027". */
  dates?: { label: string; occurs_at: string | null; display_text: string | null }[]
}

/** A CMS date-time as the day it falls on in Bangladesh ("2026-10-14"). */
const day = (dateTime: string | null) => (dateTime ? isoToday(new Date(dateTime)) : null)

/**
 * "open" and "closed" are set by hand; "automatic" is open between the registration dates. Worked
 * out when the list is fetched, so it can lag by up to the page's cache time.
 */
function registrationOpen({ registration_status, registration_opens_at, registration_closes_at }: ApiEvent["extra"]) {
  if (registration_status === "open") return true
  if (registration_status !== "automatic" || (!registration_opens_at && !registration_closes_at)) return false
  const now = Date.now()
  const opened = !registration_opens_at || Date.parse(registration_opens_at) <= now
  const notClosed = !registration_closes_at || Date.parse(registration_closes_at) > now
  return opened && notClosed
}

/** A row shows its date when it has one, else its text ("Open now"), else "TBA". */
function toDateRow(row: NonNullable<ApiEvent["dates"]>[number]): EventDate {
  const date = day(row.occurs_at)
  return date ? { label: row.label, date } : { label: row.label, text: row.display_text?.trim() || "TBA" }
}

function toEvent({ content, extra, dates }: ApiEvent): UpdateEvent {
  const start = day(content.starts_at)
  const end = day(content.ends_at)
  // The button needs both a label and a link from the CMS ("Website display" screen); the
  // registration link stands in when only the label is set.
  const actionUrl = extra.action_url || content.registration_url
  return {
    id: content.slug,
    type: content.categories?.[0]?.slug ?? "",
    title: content.title,
    text: extra.summary?.trim() || toPlainText(content.description) || "",
    venue: content.venue?.trim() ?? "",
    date: start,
    endDate: end && end !== start ? end : undefined,
    registrationOpen: registrationOpen(extra),
    dates: (dates ?? []).map(toDateRow),
    attachments: (content.media ?? []).map((file) => ({ name: file.original_name, href: file.url })),
    action: extra.action_label && actionUrl ? { label: extra.action_label, href: actionUrl } : undefined,
  }
}

/**
 * Every published event, plus the types (event categories) they use for the filter. There is no
 * public categories endpoint, so the filter is built from the events themselves.
 */
export async function getEvents() {
  const res = await api.get<{ data: ApiEvent[] }>(ENDPOINTS.EVENTS, { params: { per_page: 100 } })
  const items = res.data.data

  const types = new Map<string, FilterOption>()
  for (const { content } of items) {
    const category = content.categories?.[0]
    if (category) types.set(category.slug, { key: category.slug, label: category.name })
  }

  return { events: items.map(toEvent), types: [...types.values()] }
}
