"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { m, useMotionValueEvent, useScroll } from "motion/react"

import { Container } from "@/components/layout/container"
import { holdHeader } from "@/components/layout/sticky-header"
import { SmartLink } from "@/components/shared/smart-link"
import { StickyBar } from "@/components/shared/sticky-bar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type SectionNavProps = { sections: { id: string; label: string }[]; apply?: { label: string; href: string } }

/** "On this page" bar pinned under the site header (see StickyBar). It underlines the section being read. */
export function SectionNav({ sections, apply }: SectionNavProps) {
  const [active, setActive] = useState<string>()
  const listRef = useRef<HTMLUListElement>(null)
  const { scrollY } = useScroll()

  const update = useCallback(() => {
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
    <StickyBar>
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
                    // Jumping up to an earlier section shouldn't bring the site header back.
                    onClick={holdHeader}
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
        {apply && (
          <Button asChild variant="brand" size="brand" className="hidden h-10 sm:inline-flex">
            <SmartLink href={apply.href}>{apply.label}</SmartLink>
          </Button>
        )}
      </Container>
    </StickyBar>
  )
}
