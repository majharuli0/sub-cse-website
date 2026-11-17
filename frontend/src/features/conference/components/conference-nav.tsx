"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { Container } from "@/components/layout/container"
import { holdHeader } from "@/components/layout/sticky-header"
import { StickyBar } from "@/components/shared/sticky-bar"
import { cn } from "@/lib/utils"

type ConferenceNavProps = {
  sections: { id: string; label: string }[]
  /** Sections that count as part of another one while being read (e.g. About under Overview). */
  aliases?: Record<string, string>
  cta: { label: string; href: string }
}

/** The conference's own dark bar, pinned under the site header, with the current section as a pill. */
export function ConferenceNav({ sections, aliases = {}, cta }: ConferenceNavProps) {
  const [active, setActive] = useState(sections[0]?.id)
  const listRef = useRef<HTMLUListElement>(null)
  const { scrollY } = useScroll()

  const update = useCallback(() => {
    // The current section is the last one whose top has passed 40% down the viewport.
    const line = window.innerHeight * 0.4
    const ids = [...sections.map(({ id }) => id), ...Object.keys(aliases)]
    let current: { id: string; top: number } | undefined
    for (const id of ids) {
      const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
      if (top <= line && (!current || top > current.top)) current = { id, top }
    }
    const id = current?.id ?? sections[0]?.id
    setActive(id && aliases[id] ? aliases[id] : id)
  }, [sections, aliases])

  useMotionValueEvent(scrollY, "change", update)
  useEffect(() => {
    const frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [update])

  // On narrow screens the links scroll sideways; keep the current one in view.
  useEffect(() => {
    const list = listRef.current
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]')
    if (!list || !link || list.scrollWidth <= list.clientWidth) return
    const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollTo({ left: list.scrollLeft + offset - 12, behavior: "smooth" })
  }, [active])

  return (
    <StickyBar className="border-white/10 bg-(--cf-navy)">
      <Container className="flex h-[60px] items-center gap-3 sm:gap-6">
        <a
          href={`#${sections[0]?.id}`}
          onClick={holdHeader}
          className="flex shrink-0 items-center gap-2.5 font-(family-name:--font-grotesk) text-base font-semibold whitespace-nowrap text-white"
        >
          <ConferenceMark />
          <span className="hidden md:inline">
            CSE Conference <b className="text-(--cf-sun)">2027</b>
          </span>
        </a>

        <nav aria-label="Conference sections" className="min-w-0 flex-1">
          <ul ref={listRef} className="flex [scrollbar-width:none] gap-1 overflow-x-auto py-1">
            {sections.map((section) => {
              const current = section.id === active
              return (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    aria-current={current ? "location" : undefined}
                    onClick={holdHeader}
                    className={cn(
                      "block rounded-full px-[11px] py-2 text-sm font-medium whitespace-nowrap transition-colors",
                      current ? "bg-white text-[#0e1838]" : "text-(--cf-on-navy) hover:bg-white/8 hover:text-white"
                    )}
                  >
                    {section.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <a
          href={cta.href}
          onClick={holdHeader}
          className="hidden h-10 shrink-0 items-center rounded-full bg-(--cf-coral) px-4 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-(--cf-coral-hover) xl:inline-flex"
        >
          {cta.label}
        </a>
      </Container>
    </StickyBar>
  )
}

/** Four colored squares, the conference's small mark. */
export function ConferenceMark() {
  return (
    <span aria-hidden className="grid grid-cols-[repeat(2,10px)] gap-[3px]">
      <i className="block size-2.5 rounded-tl-[10px] bg-(--cf-coral)" />
      <i className="block size-2.5 rounded-full bg-[#f6b21b]" />
      <i className="block size-2.5 bg-[#1fa88f]" />
      <i className="block size-2.5 rounded-br-[10px] bg-(--cf-violet)" />
    </span>
  )
}
