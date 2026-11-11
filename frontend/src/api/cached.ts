import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { getCourseDetails } from "@/api/courses"
import { getEvents } from "@/api/events"
import { getNotices } from "@/api/notices"
import { eventsPage } from "@/features/updates/data/events"
import { noticesPage } from "@/features/updates/data/notices"

/**
 * Server cache for PAGES (not TanStack). Pages call these so their HTML is
 * prebuilt (fast + SEO) and Laravel is hit at most once an hour.
 * Laravel can refresh a tag right away via POST /api/revalidate.
 */
export const CACHE_TAGS = {
  COURSES: "courses",
  NOTICES: "notices",
  EVENTS: "events",
}

/** Each type in the site's usual order; ones the site doesn't know yet go last. */
function inOrder<T extends { key: string }>(items: T[], known: { key: string }[]) {
  const order = known.map(({ key }) => key)
  const rank = (key: string) => (order.includes(key) ? order.indexOf(key) : order.length)
  return [...items].sort((a, b) => rank(a.key) - rank(b.key))
}

export async function getCachedCourseDetails(slug: string) {
  "use cache"
  cacheLife("hours")
  cacheTag(CACHE_TAGS.COURSES)

  return getCourseDetails(slug)
}

/**
 * Notices for /notices and the home page. If Laravel can't be reached, the static notices show
 * instead, cached only for minutes so the real ones come back soon.
 */
export async function getCachedNotices() {
  "use cache"
  cacheTag(CACHE_TAGS.NOTICES)

  try {
    const { notices, categories } = await getNotices()
    // In dev, admin changes show on refresh; in production, Laravel's revalidate call refreshes it.
    if (process.env.NODE_ENV === "development") cacheLife("seconds")
    else cacheLife("hours")
    return { notices, categories: inOrder(categories, noticesPage.categories) }
  } catch {
    cacheLife("minutes")
    return { notices: noticesPage.notices, categories: noticesPage.categories }
  }
}

/**
 * Events for /events and the home page, with the types they use. If Laravel can't be reached, the
 * static events show instead, cached only for minutes so the real ones come back soon.
 */
export async function getCachedEvents() {
  "use cache"
  cacheTag(CACHE_TAGS.EVENTS)

  try {
    const { events, types } = await getEvents()
    if (process.env.NODE_ENV === "development") cacheLife("seconds")
    else cacheLife("hours")
    return { events, types: inOrder(types, eventsPage.types) }
  } catch {
    cacheLife("minutes")
    return { events: eventsPage.events, types: eventsPage.types }
  }
}
