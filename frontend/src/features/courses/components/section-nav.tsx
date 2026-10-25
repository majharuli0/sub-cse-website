"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { m, useMotionValueEvent, useScroll } from "motion/react"

import { Container } from "@/components/layout/container"
import { SmartLink } from "@/components/shared/smart-link"
import { Button } from "@/components/ui/button"
import type { CourseLink } from "@/features/courses/types"
import { cn } from "@/lib/utils"

type SectionNavProps = { sections: { id: string; label: string }[]; apply: CourseLink }

/**
 * "On this page" bar pinned under the site header. It slides up with the header
 * when the header collapses, and underlines the section being read.
 */
export function SectionNav({ sections, apply }: SectionNavProps) {
  const [active, setActive] = useState<string>()
  const [pinned, setPinned] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const markerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  const update = useCallback(() => {
    // Pinned once the bar's place in the page reaches the bottom of the site header.
    // The marker sits where the bar would be if it didn't stick (it never moves itself).
    const headerHeight = document.querySelector("header")?.offsetHeight ?? 0
    setPinned((markerRef.current?.getBoundingClientRect().top ?? Infinity) <= headerHeight)

    // The current section is the last one whose top has passed 40% down the viewport
    // (none while the hero is in view). Read on every scroll, so fast jumps can't skip it.
    const line = window.innerHeight * 0.4
    const passed = sections.filter(
      ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line
    )
    setActive(passed.at(-1)?.id)
  }, [sections])

  useMotionValueEvent(scrollY, "change", update)
  // Initial value, e.g. when the page opens at #courses (next frame, once layout has settled).
  useEffect(() => {
    const frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [update])

  // On phones the links scroll sideways; keep the current one in view.
  useEffect(() => {
    const list = listRef.current
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]')
    if (!list || !link || list.scrollWidth <= list.clientWidth) return
    // Measured on screen: offsetLeft would be relative to the link's positioned <li> (always 0).
    const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollTo({ left: list.scrollLeft + offset - 18, behavior: "smooth" })
  }, [active])

  return (
    <>
      <div ref={markerRef} aria-hidden />
      <div
        data-section-nav
        data-pinned={pinned}
        className={cn(
          "sticky top-(--header-h) z-30 border-b border-line bg-background",
          // Once pinned, scrolling down hides the site header (see sticky-header.tsx) and this
          // bar moves up to the top of the screen in step with it, taking over its shadow.
          "transition-[translate,box-shadow] duration-300 ease-soft",
          "data-[pinned=true]:[header[data-compact=true]~main_&]:-translate-y-(--header-h) data-[pinned=true]:[header[data-compact=true]~main_&]:shadow-[0_6px_20px_rgb(var(--shadow-color)/0.08)]"
        )}
      >
        <Container className="flex h-[52px] items-center justify-between gap-4 sm:h-[60px]">
          <nav aria-label="On this page" className="-mx-[18px] min-w-0 sm:mx-0">
            <ul
              ref={listRef}
              className="flex [scrollbar-width:none] gap-5 overflow-x-auto px-[18px] text-[15px] font-medium whitespace-nowrap sm:gap-7 sm:px-0"
            >
              {sections.map((section) => {
                const current = section.id === active
                return (
                  <li key={section.id} className="relative">
                    <a
                      href={`#${section.id}`}
                      aria-current={current ? "location" : undefined}
                      className={cn(
                        "block py-3.5 transition-colors hover:text-heading",
                        current ? "text-heading" : "text-ink-2"
                      )}
                    >
                      {section.label}
                    </a>
                    {current && (
                      <m.span
                        layoutId="section-nav-current"
                        aria-hidden
                        className="absolute inset-x-0 bottom-2 h-0.5 rounded-full bg-heading"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
          <Button asChild variant="brand" size="brand" className="hidden h-10 sm:inline-flex">
            <SmartLink href={apply.href}>{apply.label}</SmartLink>
          </Button>
        </Container>
      </div>
    </>
  )
}
