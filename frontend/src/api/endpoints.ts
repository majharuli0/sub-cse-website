// All Laravel API endpoints (relative to NEXT_PUBLIC_API_URL).
export const ENDPOINTS = {
  COURSE_DETAILS: (slug: string) => `/courses/${slug}`,
  NOTICES: "/v1/website/notices",
  EVENTS: "/v1/website/events",
}
