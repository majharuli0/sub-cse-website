"use client"

import { useRef, useState } from "react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"

/** Scroll distance before the utility bar starts hiding (keeps it put near the top). */
const HIDE_AFTER_PX = 120
/** Ignore tiny scroll jitters (trackpads, Lenis easing). */
const MIN_DELTA_PX = 4

/**
 * Sticky site header. Scrolling down slides the utility bar out of view so only
 * the main nav stays pinned; any scroll up brings both back.
 */
export function StickyHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  const { scrollY } = useScroll()
  const last = useRef(0)
  const [compact, setCompact] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - last.current
    if (Math.abs(delta) >= MIN_DELTA_PX) {
      setCompact(delta > 0 && y > HIDE_AFTER_PX)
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
