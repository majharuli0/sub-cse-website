import type { IsoDate, Notice, UpdateEvent } from "@/features/updates/types"

/** Shown where a date isn't known yet. */
export const DATE_PLACEHOLDER = "Date TBA"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function parts(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  return { year, month: MONTHS[month - 1], day }
}

/** "14 Oct 2026", or "Date TBA" when the date isn't known yet. */
export function formatDate(date: IsoDate) {
  if (!date) return DATE_PLACEHOLDER
  const { year, month, day } = parts(date)
  return `${day} ${month} ${year}`
}

/** The two lines of an event's date tile: "14" and "Oct 2026", or "TBA" while there's no date. */
export function dateTile(event: UpdateEvent) {
  if (event.registrationOpen) return { day: "Open", month: "Now" }
  if (!event.date) return { day: "TBA", month: "Date to come" }
  const { year, month, day } = parts(event.date)
  return { day: String(day), month: `${month} ${year}` }
}

/** Today in Bangladesh as an ISO date, e.g. "2026-10-26". */
export function isoToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(now)
}

/**
 * Upcoming until its last day has passed. An event with registration open, or with no date yet,
 * is upcoming. ISO dates compare correctly as strings.
 */
export function isUpcoming(event: UpdateEvent, today: string) {
  if (event.registrationOpen || !event.date) return true
  return (event.endDate ?? event.date) >= today
}

/** Upcoming events, the soonest first (registration open first, then by date, undated last, list order otherwise). */
export function upcomingEvents(events: UpdateEvent[], today: string) {
  const rank = (event: UpdateEvent) => (event.registrationOpen ? 0 : event.date ? 1 : 2)
  return events
    .filter((event) => isUpcoming(event, today))
    .sort((a, b) => rank(a) - rank(b) || (a.date && b.date ? a.date.localeCompare(b.date) : 0))
}

/** Past events, the newest first. */
export function pastEvents(events: UpdateEvent[], today: string) {
  return events.filter((event) => !isUpcoming(event, today)).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
}

/** Pinned first; otherwise the list order (newest first). */
export function sortNotices(notices: Notice[]) {
  return [...notices].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned))
}
