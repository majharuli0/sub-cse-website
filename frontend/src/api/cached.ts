import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { getAlumni, getHomeAlumni } from "@/api/alumni"
import { getCourseDetails } from "@/api/courses"
import { getEvents } from "@/api/events"
import { getGallery } from "@/api/gallery"
import { getNews, getNewsStory } from "@/api/news"
import { getNotices } from "@/api/notices"
import { getFaculty, getFacultyProfile, getStaff } from "@/api/people"
import { facultyPage, facultyProfileUrl } from "@/features/people/data/faculty"
import { getFacultyProfile as staticFacultyProfile } from "@/features/people/data/faculty-profiles"
import { staffPage } from "@/features/people/data/staff"
import { alumniPage } from "@/features/people/data/alumni"
import { homeAlumniIds } from "@/features/home/data/people"
import type { FacultyProfile } from "@/features/people/types"
import { galleryPage } from "@/features/about/data/gallery"
import { galleryFilters, galleryItems } from "@/features/home/data/gallery"
import { eventsPage } from "@/features/updates/data/events"
import { newsPage } from "@/features/updates/data/news"
import { noticesPage } from "@/features/updates/data/notices"
import type { NewsCategory, NewsPage, NewsStoryPage } from "@/features/updates/types"

/**
 * Server cache for PAGES (not TanStack). Pages call these so their HTML is
 * prebuilt (fast + SEO) and Laravel is hit at most once an hour.
 * Laravel can refresh a tag right away via POST /api/revalidate.
 */
export const CACHE_TAGS = {
  COURSES: "courses",
  NOTICES: "notices",
  EVENTS: "events",
  NEWS: "news",
  PEOPLE: "people",
  GALLERY: "gallery",
  ALUMNI: "alumni",
}

/** The alumni directory, with static content only when the API request fails. */
export async function getCachedAlumni() {
  "use cache"
  cacheTag(CACHE_TAGS.ALUMNI)

  try {
    const result = await getAlumni()
    devOrHours()
    return result
  } catch {
    cacheLife("minutes")
    return { alumni: alumniPage.alumni, countries: alumniPage.countries }
  }
}

/** The CMS chooses the homepage alumni and their order independently of the directory. */
export async function getCachedHomeAlumni() {
  "use cache"
  cacheTag(CACHE_TAGS.ALUMNI)

  try {
    const { alumni } = await getAlumni()
    const selected = await getHomeAlumni(alumni)
    devOrHours()
    return selected
  } catch {
    cacheLife("minutes")
    return homeAlumniIds.flatMap((id) => alumniPage.alumni.filter((person) => person.id === id))
  }
}

/**
 * In dev, CMS changes show on the next refresh or two (refreshed every second). In production the
 * cache lasts hours and Laravel's revalidate call refreshes it right away. The dev values are the
 * shortest allowed on fully static pages (`ensureStatic = "navigation"`): `stale` at least 30 seconds
 * and `expire` at least 5 minutes, or Next.js treats the data as request-time and reports an error.
 */
function devOrHours() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 30, revalidate: 1, expire: 300 })
  else cacheLife("hours")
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
    devOrHours()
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
    devOrHours()
    return { events, types: inOrder(types, eventsPage.types) }
  } catch {
    cacheLife("minutes")
    return { events: eventsPage.events, types: eventsPage.types }
  }
}

/**
 * Stories for /news, story pages, the sitemap and the home page, with the categories they use. Badge
 * text and colour come from the static categories by key; a category the site doesn't know yet gets
 * the default colour. If Laravel can't be reached, the static stories show instead.
 */
export async function getCachedNews(): Promise<{ stories: NewsPage["stories"]; categories: NewsCategory[] }> {
  "use cache"
  cacheTag(CACHE_TAGS.NEWS)

  try {
    const { stories, categories } = await getNews()
    devOrHours()
    const styled = categories.map((category): NewsCategory => ({
      tone: "primary",
      ...newsPage.categories.find(({ key }) => key === category.key),
      ...category,
    }))
    return { stories, categories: inOrder(styled, newsPage.categories) }
  } catch {
    cacheLife("minutes")
    return { stories: newsPage.stories, categories: newsPage.categories }
  }
}

/** One story's page content; null when there is no such published story. */
export async function getCachedNewsStory(slug: string): Promise<NewsStoryPage | null> {
  "use cache"
  cacheTag(CACHE_TAGS.NEWS)

  try {
    const story = await getNewsStory(slug)
    devOrHours()
    return story
  } catch {
    cacheLife("minutes")
    return newsPage.stories.find((story) => story.slug === slug) ?? null
  }
}

/**
 * Faculty for /faculty, profiles, the home carousel and the sitemap, with the role groups. If Laravel
 * can't be reached, the static list shows instead.
 */
export async function getCachedFaculty() {
  "use cache"
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const faculty = await getFaculty()
    devOrHours()
    return faculty
  } catch {
    cacheLife("minutes")
    const members = facultyPage.members.map((member) => ({ ...member, profileUrl: facultyProfileUrl(member.id) }))
    return { members, groups: facultyPage.groups }
  }
}

/** Staff for /staff, with their teams. If Laravel can't be reached, the page lists no one. */
export async function getCachedStaff() {
  "use cache"
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const staff = await getStaff()
    devOrHours()
    return staff
  } catch {
    cacheLife("minutes")
    return { members: staffPage.members, teams: staffPage.teams }
  }
}

/** One faculty profile; null when there is no such active member. */
export async function getCachedFacultyProfile(slug: string): Promise<FacultyProfile | null> {
  "use cache"
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const profile = await getFacultyProfile(slug)
    devOrHours()
    return profile
  } catch {
    cacheLife("minutes")
    const profile = staticFacultyProfile(slug)
    return profile ? { ...profile, profileUrl: facultyProfileUrl(profile.id) } : null
  }
}

/**
 * The gallery for /gallery and the home page: photos, albums with photos, and the categories in use.
 * If Laravel can't be reached, the static photos show instead.
 */
export async function getCachedGallery() {
  "use cache"
  cacheTag(CACHE_TAGS.GALLERY)

  try {
    const gallery = await getGallery()
    devOrHours()
    return gallery
  } catch {
    cacheLife("minutes")
    return {
      photos: galleryItems,
      albums: galleryPage.albums,
      categories: galleryFilters.filter((option) => option.value !== "all"),
    }
  }
}
