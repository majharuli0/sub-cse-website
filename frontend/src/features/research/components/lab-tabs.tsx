"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { Container } from "@/components/layout/container"
import { holdHeader } from "@/components/layout/sticky-header"
import { StickyBar } from "@/components/shared/sticky-bar"
import { cn } from "@/lib/utils"

/** The lab page's section links, pinned under the header; the section being read is filled in. */
export function LabTabs({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id)
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  // The current section is the last one whose top has passed 40% down the viewport (the first
  // while the hero is in view). Read on every scroll, so fast jumps can't skip it.
  const update = useCallback(() => {
    const line = window.innerHeight * 0.4
    const passed = sections.filter(
      ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line
    )
    setActive(passed.at(-1)?.id ?? sections[0]?.id)
  }, [sections])

  useMotionValueEvent(scrollY, "change", update)
  useEffect(() => {
    const frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [update])

  // On phones the links scroll sideways; keep the current one in view.
  useEffect(() => {
    const list = listRef.current
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]')
    if (!list || !link || list.scrollWidth <= list.clientWidth) return
    const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollTo({ left: list.scrollLeft + offset - 18, behavior: "smooth" })
  }, [active])

  return (
    <StickyBar className="bg-background/97 shadow-[0_4px_14px_rgb(var(--shadow-color)/0.05)]">
      <Container>
        <nav aria-label="Lab sections" className="-mx-[18px] sm:mx-0">
          <div
            ref={listRef}
            className="flex h-[60px] [scrollbar-width:none] items-center gap-1.5 overflow-x-auto px-[18px] sm:h-[68px] sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {sections.map((section) => {
              const current = section.id === active
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={current ? "location" : undefined}
                  onClick={holdHeader}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center rounded-sm px-3.5 text-sm font-medium whitespace-nowrap transition-colors sm:h-11 sm:px-[18px] sm:text-[15px]",
                    current ? "bg-primary text-primary-foreground" : "text-ink-2 hover:bg-surface hover:text-heading"
                  )}
                >
                  {section.label}
                </a>
              )
            })}
          </div>
        </nav>
      </Container>
    </StickyBar>
  )
}
