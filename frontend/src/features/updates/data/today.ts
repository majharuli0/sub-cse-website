import "server-only"

import { cacheLife } from "next/cache"

import { isoToday } from "@/features/updates/dates"

/**
 * Today's date for splitting events into upcoming and past on the server. Cached so the pages stay
 * static: the date is read when a page is prerendered and again once a day after that (the page is
 * regenerated in the background). The events list also checks the date in the browser, so a page
 * served from an older build still shows the right split.
 */
export async function getToday() {
  "use cache"
  cacheLife("days")
  return isoToday()
}
