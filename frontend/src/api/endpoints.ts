// All Laravel API endpoints (relative to NEXT_PUBLIC_API_URL).
export const ENDPOINTS = {
  ALUMNI: "/v1/website/alumni",
  HOME_ALUMNI: "/v1/website/pages/home/sections/alumni_carousel/selections",
  COURSE_DETAILS: (slug: string) => `/v1/website/programs/${encodeURIComponent(slug)}`,
  NOTICES: "/v1/website/notices",
  EVENTS: "/v1/website/events",
  NEWS: "/v1/website/news",
  NEWS_STORY: (slug: string) => `/v1/website/news/${encodeURIComponent(slug)}`,
  PEOPLE: "/v1/website/people",
  PERSON: (slug: string) => `/v1/website/people/${encodeURIComponent(slug)}`,
  PEOPLE_GROUPS: "/v1/website/people/groups",
  GALLERY_CATEGORIES: "/v1/website/gallery-categories",
  GALLERIES: "/v1/website/galleries",
  GALLERY_ITEMS: (slug: string) => `/v1/website/galleries/${encodeURIComponent(slug)}/items`,
}
