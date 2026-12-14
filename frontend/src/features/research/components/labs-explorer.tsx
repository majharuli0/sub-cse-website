"use client"

import { useRef, useState } from "react"
import { Search } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { Reveal } from "@/components/shared/reveal"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { Button } from "@/components/ui/button"
import type { LabsPage } from "@/features/research/types"
import { cn } from "@/lib/utils"

const ALL = "all"

/** One lab card. The card is rendered on the server; this only filters it. */
export type LabItem = { key: string; themes: string[]; text: string; card: React.ReactNode }

type LabsExplorerProps = {
  crumbs: Crumb[]
  intro: LabsPage["intro"]
  themes: LabsPage["themes"]
  stats: { value: number; label: string }[]
  items: LabItem[]
}

const inTheme = (item: LabItem, theme: string) => theme === ALL || item.themes.includes(theme)

/** The directory's hero (with the search), the theme chips pinned under the header, and the cards. */
export function LabsExplorer({ crumbs, intro, themes, stats, items }: LabsExplorerProps) {
  const [theme, setTheme] = useState(ALL)
  const [query, setQuery] = useState("")
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  const search = query.trim().toLowerCase()
  const shown = items.filter((item) => inTheme(item, theme) && (!search || item.text.toLowerCase().includes(search)))

  function clear() {
    setTheme(ALL)
    setQuery("")
    scrollBelowBars(resultsRef.current)
  }

  return (
    <>
      <PanelHero titleId="labs-title" crumbs={crumbs} {...intro}>
        <Reveal index={4}>
          <label className="mt-6 flex h-[52px] max-w-[640px] cursor-text items-center gap-3 rounded-full bg-white px-[18px] shadow-[0_10px_30px_rgb(8_16_40/0.28)] transition-shadow focus-within:shadow-[0_0_0_3px_var(--highlight),0_10px_30px_rgb(8_16_40/0.28)] sm:mt-[30px] sm:h-[58px] sm:px-[22px]">
            <Search aria-hidden className="size-5 shrink-0 text-[#5A6378]" />
            <span className="sr-only">Search labs</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={intro.search}
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-[#1A2238] outline-none placeholder:text-[#5A6378] sm:text-base"
            />
          </label>
        </Reveal>
        <Reveal index={5} className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
          {stats.map((stat) => (
            <span
              key={stat.label}
              className="flex items-baseline gap-2.5 rounded-[12px] border border-white/18 bg-white/6 px-3.5 py-2.5 sm:px-[18px] sm:py-3"
            >
              <b className="text-xl font-semibold sm:text-2xl">{stat.value}</b>
              <span className="text-[13px] text-on-panel sm:text-sm">{stat.label}</span>
            </span>
          ))}
        </Reveal>
      </PanelHero>

      <StickyBar className="bg-background/96">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3.5">
          <div
            role="group"
            aria-label="Filter labs by research theme"
            className="-mr-[18px] flex gap-2 overflow-x-auto pr-[18px] pb-0.5 sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0"
          >
            {themes.map((option) => {
              const active = option.key === theme
              const count = items.filter((item) => inTheme(item, option.key)).length
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTheme(option.key)
                    scrollBelowBars(resultsRef.current)
                  }}
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border pr-2 pl-4 text-[15px] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-line bg-card text-foreground hover:border-line-strong"
                  )}
                >
                  {option.label}
                  <span
                    className={cn(
                      "inline-flex h-[26px] min-w-[26px] items-center justify-center rounded-full px-1.5 text-[13px] font-semibold",
                      active ? "bg-white/18 text-primary-foreground" : "bg-surface text-ink-2"
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {shown.length} of {items.length} labs
          </p>
        </Container>
      </StickyBar>

      <Container className="pt-7">
        <div ref={resultsRef}>
          <h2 className="text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]">
            Explore our research labs
          </h2>
          <p className="mt-2 text-muted-foreground">
            Each lab is run by a faculty member, who keeps its page up to date.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-md border border-dashed border-line-strong px-6 py-10 text-center">
            <p className="text-lg font-bold break-words text-heading">No research labs to show yet</p>
            <p className="mt-1.5 text-muted-foreground">Labs will appear here once they are published.</p>
          </div>
        ) : shown.length > 0 ? (
          <ul className="relative mt-7 grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((item) => (
                <m.li
                  key={item.key}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  className="min-w-0"
                >
                  {item.card}
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="mt-8 rounded-md border border-dashed border-line-strong px-6 py-10 text-center">
            <p className="text-lg font-bold break-words text-heading">No labs match your search</p>
            <p className="mt-1.5 mb-[18px] text-muted-foreground">Try another word or theme, or clear the search.</p>
            <Button
              type="button"
              variant="outline"
              size="brand"
              onClick={clear}
              className="border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"
            >
              Show all labs
            </Button>
          </div>
        )}
      </Container>
    </>
  )
}
