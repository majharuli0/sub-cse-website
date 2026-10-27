"use client"

import { useRef, useState } from "react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"

/** Scroll distance before the utility bar starts hiding (keeps it put near the top). */
const HIDE_AFTER_PX = 120
/** Ignore tiny scroll jitters (trackpads, Lenis easing). */
const MIN_DELTA_PX = 4

/** How long the page must be still before a hold (below) ends. */
const SETTLE_MS = 200
/** Input that means the reader is scrolling themselves. */
const READER_INPUT = ["wheel", "touchmove", "keydown", "pointerdown"] as const

let held = false
let release = () => {}

/**
 * Stops the header coming back while the page scrolls itself, e.g. when a tab in a page's own bar
 * jumps up to an earlier section: only a scroll up by the reader should bring it back. Ends once
 * the page has been still for a moment, or as soon as the reader scrolls.
 */
export function holdHeader() {
  release()
  held = true
  let timer: ReturnType<typeof setTimeout>
  const settle = () => {
    clearTimeout(timer)
    timer = setTimeout(release, SETTLE_MS)
  }
  release = () => {
    held = false
    clearTimeout(timer)
    window.removeEventListener("scroll", settle)
    READER_INPUT.forEach((type) => window.removeEventListener(type, release))
    release = () => {}
  }
  window.addEventListener("scroll", settle, { passive: true })
  READER_INPUT.forEach((type) => window.addEventListener(type, release, { passive: true }))
  // The scroll starts within a frame or two; give it a little longer in case it never does.
  timer = setTimeout(release, SETTLE_MS * 2)
}

/**
 * Sticky site header. Scrolling down slides the utility bar out of view so only
 * the main nav stays pinned; any scroll up brings both back (except while held, above).
 */
export function StickyHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  const { scrollY } = useScroll()
  const last = useRef(0)
  const [compact, setCompact] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - last.current
    if (Math.abs(delta) >= MIN_DELTA_PX) {
      if (!held || delta > 0 || y <= HIDE_AFTER_PX) setCompact(delta > 0 && y > HIDE_AFTER_PX)
      last.current = y
    }
    setScrolled(y > 4)
  })

  return (
    <header
      id="top"
      data-compact={compact}
      data-scrolled={scrolled}
      className={cn(
        // Only the 44px utility bar slides away (it doesn't exist below `sm`).
        "sticky top-0 z-40 border-b border-line bg-background transition-[translate,box-shadow] duration-300 ease-soft data-[scrolled=true]:shadow-[0_6px_20px_rgb(var(--shadow-color)/0.08)] sm:data-[compact=true]:-translate-y-11",
        // Pages with their own sticky bar ([data-section-nav]) keep the whole header until that
        // bar is pinned under it, then hide the whole header so only one bar stays on screen.
        // The shadow goes too, or it would fall on that bar.
        "[&:has(~main_[data-section-nav])]:data-[compact=true]:translate-y-0",
        "[&:has(~main_[data-section-nav][data-pinned=true])]:data-[compact=true]:-translate-y-full [&:has(~main_[data-section-nav][data-pinned=true])]:data-[compact=true]:shadow-none",
        className
      )}
    >
      {children}
    </header>
  )
}
