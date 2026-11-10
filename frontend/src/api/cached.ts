import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { getCourseDetails } from "@/api/courses"
import { getNotices } from "@/api/notices"
import { noticesPage } from "@/features/updates/data/notices"

/**
 * Server cache for PAGES (not TanStack). Pages call these so their HTML is
 * prebuilt (fast + SEO) and Laravel is hit at most once an hour.
 * Laravel can refresh a tag right away via POST /api/revalidate.
 */
export const CACHE_TAGS = {
  COURSES: "courses",
  NOTICES: "notices",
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
    // Filter in the site's usual order; categories the site doesn't know yet go last.
    const order = noticesPage.categories.map(({ key }) => key)
    const rank = (key: string) => (order.includes(key) ? order.indexOf(key) : order.length)
    return { notices, categories: categories.sort((a, b) => rank(a.key) - rank(b.key)) }
  } catch {
    cacheLife("minutes")
    return { notices: noticesPage.notices, categories: noticesPage.categories }
  }
}
