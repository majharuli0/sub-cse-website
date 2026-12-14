import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { withoutPlaceholders } from "@/lib/placeholders"

import { getAlumni } from "@/api/alumni"
import { getSiteSettings, staticSiteSettings } from "@/api/settings"
import { getHomeContent, staticHomeContent } from "@/api/home"
import { getAboutContent, staticAboutContent } from "@/api/department"
import { getFacilitiesPage } from "@/api/facilities"
import { getResearchAreas, getStudentProjects } from "@/api/research"
import { getResearchLabs } from "@/api/labs"
import { applyPageHeader, getPageHeaders, type PageKey } from "@/api/page-headers"
import { getIupcContent } from "@/api/iupc"
import { getConferencePage } from "@/api/conference"
import { conferencePage } from "@/features/conference/data/conference"
import { iupcLinks, iupcPage } from "@/features/iupc/data/iupc"
import { researchAreasPage } from "@/features/research/data/areas"
import { projectsPage } from "@/features/research/data/projects"
import { facilitiesPage } from "@/features/about/data/facilities"
import { getCourseDetails, getProgramCards } from "@/api/courses"
import type { ApiError } from "@/api/axios"
import { getCourse } from "@/features/courses/data"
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
 * prebuilt (fast + SEO). The shared api profile in next.config.ts reads
 * API_CACHE_REVALIDATE_SECONDS for both normal results and API-error fallbacks.
 * POST /api/revalidate can also expire a tag immediately; Laravel calls it after
 * admin saves (backend FrontendRevalidator::TAGS must list the same names).
 */
export const CACHE_TAGS = {
  COURSES: "courses",
  NOTICES: "notices",
  EVENTS: "events",
  NEWS: "news",
  PEOPLE: "people",
  GALLERY: "gallery",
  ALUMNI: "alumni",
  SETTINGS: "settings",
  HOME: "home",
  ABOUT: "about",
  FACILITIES: "facilities",
  RESEARCH: "research",
  LABS: "labs",
  HEADERS: "headers",
  IUPC: "iupc",
  CONFERENCE: "conference",
} as const

/** The alumni directory, with static content only when the API request fails. */
export async function getCachedAlumni() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.ALUMNI)

  try {
    const result = await getAlumni()
    return result
  } catch {
    return { alumni: alumniPage.alumni, countries: alumniPage.countries }
  }
}

/** The CMS chooses the homepage alumni and their order independently of the directory. */
export async function getCachedHomeAlumni() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.ALUMNI)

  try {
    const { home } = await getAlumni()
    return home
  } catch {
    return homeAlumniIds.flatMap((id) => alumniPage.alumni.filter((person) => person.id === id))
  }
}

/** Each type in the site's usual order; ones the site doesn't know yet go last. */
function inOrder<T extends { key: string }>(items: T[], known: { key: string }[]) {
  const order = known.map(({ key }) => key)
  const rank = (key: string) => (order.includes(key) ? order.indexOf(key) : order.length)
  return [...items].sort((a, b) => rank(a.key) - rank(b.key))
}

async function loadCourseDetails(slug: string) {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.COURSES)

  try {
    return await getCourseDetails(slug)
  } catch (error) {
    if ((error as ApiError).status === 404) return null
    return getCourse(slug) ?? null
  }
}

export async function getCachedProgramCards() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.COURSES)
  try {
    return await getProgramCards()
  } catch {
    return (await import("@/features/home/data/programs")).programs
  }
}

/**
 * Notices for /notices and the home page. If Laravel can't be reached, the static notices show
 * instead, retried on the same environment-configured server revalidation schedule.
 */
async function loadNotices() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.NOTICES)

  try {
    const { notices, categories } = await getNotices()
    return { notices, categories: inOrder(categories, noticesPage.categories) }
  } catch {
    return { notices: noticesPage.notices, categories: noticesPage.categories }
  }
}

/**
 * Events for /events and the home page, with the types they use. If Laravel can't be reached, the
 * static events show instead, retried on the same environment-configured server revalidation schedule.
 */
async function loadEvents() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.EVENTS)

  try {
    const { events, types } = await getEvents()
    return { events, types: inOrder(types, eventsPage.types) }
  } catch {
    return { events: eventsPage.events, types: eventsPage.types }
  }
}

/**
 * Stories for /news, story pages, the sitemap and the home page, with the categories they use. Badge
 * text and colour come from the static categories by key; a category the site doesn't know yet gets
 * the default colour. If Laravel can't be reached, the static stories show instead.
 */
async function loadNews(): Promise<{ stories: NewsPage["stories"]; categories: NewsCategory[] }> {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.NEWS)

  try {
    const { stories, categories } = await getNews()
    const styled = categories.map((category): NewsCategory => ({
      tone: "primary",
      ...newsPage.categories.find(({ key }) => key === category.key),
      ...category,
    }))
    return { stories, categories: inOrder(styled, newsPage.categories) }
  } catch {
    return { stories: newsPage.stories, categories: newsPage.categories }
  }
}

/** One story's page content; null when there is no such published story. */
async function loadNewsStory(slug: string): Promise<NewsStoryPage | null> {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.NEWS)

  try {
    const story = await getNewsStory(slug)
    return story
  } catch {
    return newsPage.stories.find((story) => story.slug === slug) ?? null
  }
}

/**
 * Faculty for /faculty, profiles, the home carousel and the sitemap, with the role groups. If Laravel
 * can't be reached, the static list shows instead.
 */
export async function getCachedFaculty() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const faculty = await getFaculty()
    return faculty
  } catch {
    const members = facultyPage.members.map((member) => ({ ...member, profileUrl: facultyProfileUrl(member.id) }))
    return { members, groups: facultyPage.groups }
  }
}

/** Staff for /staff, with their teams. If Laravel can't be reached, the page lists no one. */
export async function getCachedStaff() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const staff = await getStaff()
    return staff
  } catch {
    return { members: staffPage.members, teams: staffPage.teams }
  }
}

/** One faculty profile; null when there is no such active member. */
async function loadFacultyProfile(slug: string): Promise<FacultyProfile | null> {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const profile = await getFacultyProfile(slug)
    return profile
  } catch {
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
  cacheLife("api")
  cacheTag(CACHE_TAGS.GALLERY)

  try {
    const gallery = await getGallery()
    return gallery
  } catch {
    return {
      photos: galleryItems,
      albums: galleryPage.albums,
      categories: galleryFilters.filter((option) => option.value !== "all"),
    }
  }
}

/** Contact details, social links and the admission banner for every page, with the site's own values if the API fails. */
export async function getCachedSiteSettings() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.SETTINGS)

  try {
    return await getSiteSettings()
  } catch {
    return staticSiteSettings
  }
}

/** The homepage hero, shortcut cards and figures, with the homepage's own content if the API fails. */
async function loadHomeContent() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.HOME)

  try {
    return await getHomeContent()
  } catch {
    return staticHomeContent
  }
}

/** The About page and the homepage's mission and "More about CSE" blocks, with their own content if the API fails. */
async function loadAboutContent() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.ABOUT)

  try {
    return await getAboutContent()
  } catch {
    return staticAboutContent
  }
}

/** The Facilities page from the published facilities, with the page's own content if the API fails. */
async function loadFacilitiesPage() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.FACILITIES)

  try {
    return await getFacilitiesPage()
  } catch {
    return facilitiesPage
  }
}

/** The Research page's areas, with the page's own list if the API fails. */
async function loadResearchAreas() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.RESEARCH)

  try {
    return await getResearchAreas()
  } catch {
    return researchAreasPage.areas
  }
}

/** Published student projects, with the page's own list if the API fails. */
async function loadStudentProjects() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.RESEARCH)

  try {
    return await getStudentProjects()
  } catch {
    return projectsPage.projects
  }
}

/** The published research labs with their faculty matched to the faculty list, or the page's own labs if the API fails. */
async function loadResearchLabs() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.LABS)
  cacheTag(CACHE_TAGS.PEOPLE)

  try {
    const { members } = await getCachedFaculty()
    return await getResearchLabs(members)
  } catch {
    // Never fall back to the sample labs: show none until the API answers.
    return []
  }
}

/** Every listing page's header from Admin → Page headers; none when the API fails, so pages keep their own text. */
export async function getCachedPageHeaders() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.HEADERS)

  try {
    return await getPageHeaders()
  } catch {
    return {}
  }
}

/** A listing page's hero and bottom banner with its header from the admin applied. */
export async function withPageHeader<
  I extends Parameters<typeof applyPageHeader>[1],
  C extends { title: string; subtitle: string } | undefined,
>(key: PageKey, intro: I, cta?: C) {
  return applyPageHeader((await getCachedPageHeaders())[key], intro, cta)
}

/** This IUPC edition from the CMS, or the page's own edition if none is published or the API fails. */
async function loadIupcContent() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.IUPC)
  cacheTag(CACHE_TAGS.NOTICES)

  try {
    return await getIupcContent()
  } catch {
    return { page: iupcPage, links: iupcLinks }
  }
}

/** The newest published conference edition, or the page's own content if none is published or the API fails. */
async function loadConferencePage() {
  "use cache"
  cacheLife("api")
  cacheTag(CACHE_TAGS.CONFERENCE)

  try {
    return await getConferencePage()
  } catch {
    return conferencePage
  }
}

/** CourseDetails with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedCourseDetails(slug: string) {
  return withoutPlaceholders(await loadCourseDetails(slug))
}

/** Notices with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedNotices() {
  return withoutPlaceholders(await loadNotices())
}

/** Events with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedEvents() {
  return withoutPlaceholders(await loadEvents())
}

/** News with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedNews(): Promise<{ stories: NewsPage["stories"]; categories: NewsCategory[] }> {
  return withoutPlaceholders(await loadNews())
}

/** NewsStory with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedNewsStory(slug: string): Promise<NewsStoryPage | null> {
  return withoutPlaceholders(await loadNewsStory(slug))
}

/** FacultyProfile with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedFacultyProfile(slug: string): Promise<FacultyProfile | null> {
  return withoutPlaceholders(await loadFacultyProfile(slug))
}

/** HomeContent with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedHomeContent() {
  return withoutPlaceholders(await loadHomeContent())
}

/** AboutContent with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedAboutContent() {
  return withoutPlaceholders(await loadAboutContent())
}

/** FacilitiesPage with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedFacilitiesPage() {
  return withoutPlaceholders(await loadFacilitiesPage())
}

/** ResearchAreas with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedResearchAreas() {
  return withoutPlaceholders(await loadResearchAreas())
}

/** StudentProjects with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedStudentProjects() {
  return withoutPlaceholders(await loadStudentProjects())
}

/** ResearchLabs with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedResearchLabs() {
  return withoutPlaceholders(await loadResearchLabs())
}

/** IupcContent with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedIupcContent() {
  return withoutPlaceholders(await loadIupcContent())
}

/** ConferencePage with every unconfirmed [placeholder] text removed (lib/placeholders). */
export async function getCachedConferencePage() {
  return withoutPlaceholders(await loadConferencePage())
}
