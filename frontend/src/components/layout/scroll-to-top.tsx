"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { useLenis } from "lenis/react"

/**
 * Opens every new page at the very top. Next.js only scrolls far enough to bring the new page
 * into view, which lands below the sticky header (or keeps the old position), and Lenis keeps its
 * own scroll position too. Left alone: back/forward (the browser restores where you were) and
 * links to an #anchor, which should land on their section.
 */
export function ScrollToTop() {
  const pathname = usePathname()
  const lenis = useLenis()
  const fromHistory = useRef(false)
  const first = useRef(true)

  useEffect(() => {
    const onPopState = () => {
      fromHistory.current = true
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  // Runs after the new page is committed, so after Next.js has done its own scrolling.
  useEffect(() => {
    if (first.current) {
      first.current = false // a full page load: the browser handles it
      return
    }
    if (fromHistory.current) {
      fromHistory.current = false
      return
    }
    if (window.location.hash) return
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    // Only a route change should scroll; Lenis turning up later must not.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return null
}
