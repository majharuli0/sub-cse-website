"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useLenis } from "lenis/react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { holdHeader } from "@/components/layout/sticky-header"
import { cn } from "@/lib/utils"

/**
 * A page's own bar (section nav, filters) pinned under the site header. Once it is pinned,
 * scrolling down hides the site header (see sticky-header.tsx, which looks for
 * [data-section-nav]) and this bar moves up to the top of the screen in step with it.
 */
export function StickyBar({ className, children }: { className?: string; children: React.ReactNode }) {
  const [pinned, setPinned] = useState(false)
  const markerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  // Pinned once the bar's place in the page reaches the bottom of the site header.
  // The marker sits where the bar would be if it didn't stick (it never moves itself).
  const update = useCallback(() => {
    const headerHeight = document.querySelector("header")?.offsetHeight ?? 0
    setPinned((markerRef.current?.getBoundingClientRect().top ?? Infinity) <= headerHeight)
  }, [])

  useMotionValueEvent(scrollY, "change", update)
  // Initial value, e.g. when the page opens scrolled down (next frame, once layout has settled).
  useEffect(() => {
    const frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [update])

  return (
    <>
      <div ref={markerRef} aria-hidden />
      <div
        data-section-nav
        data-pinned={pinned}
        className={cn(
          "sticky top-(--header-h) z-30 border-b border-line bg-background",
          // It takes over the header's shadow while the header is hidden.
          "transition-[translate,box-shadow] duration-300 ease-soft",
          "data-[pinned=true]:[header[data-compact=true]~main_&]:-translate-y-(--header-h) data-[pinned=true]:[header[data-compact=true]~main_&]:shadow-[0_6px_20px_rgb(var(--shadow-color)/0.08)]",
          className
        )}
      >
        {children}
      </div>
    </>
  )
}

/**
 * Returns a function that, after the next render, scrolls an element back up to just below the
 * header and the StickyBar when it has moved above them (e.g. a filter or tab change shortened
 * the page while scrolled down), so the reader isn't left looking at the footer.
 */
export function useScrollBelowBars() {
  const lenis = useLenis()
  return useCallback(
    (element: HTMLElement | null) => {
      requestAnimationFrame(() => {
        if (!element) return
        // The header stays as it is (shown or hidden) during this scroll; the bar sits under it.
        // Measured by size: a list that just got shorter can push the bar itself out of view.
        const header = Math.max(0, document.querySelector("header")?.getBoundingClientRect().bottom ?? 0)
        const bar = document.querySelector("[data-section-nav]")?.getBoundingClientRect().height ?? 0
        const offset = header + bar + 8
        const top = element.getBoundingClientRect().top
        if (top >= offset) return
        const target = window.scrollY + top - offset
        holdHeader()
        if (lenis) lenis.scrollTo(target)
        else window.scrollTo({ top: target })
      })
    },
    [lenis]
  )
}
