"use client"

import { useRef, useState } from "react"
import { ChevronDown, Search } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const ALL = "all"

/** One card in the directory. The card is rendered on the server; this only filters it. */
export type DirectoryItem = {
  key: string
  /** The item's option value for each filter, by filter key. */
  groups: Record<string, string>
  /** Text the search looks in (name, role and so on). */
  text: string
  card: React.ReactNode
}

/** A select in the bar, e.g. "Role [All roles]". */
export type DirectoryFilter = {
  key: string
  label: string
  /** The first option, which shows everything. */
  all: string
  ariaLabel: string
  /** In order. Options no item belongs to are left out. */
  options: { value: string; label: string }[]
}

export type DirectoryCopy = {
  search: { label: string; placeholder: string }
  /** e.g. "faculty members", in "Showing 3 of 33 faculty members". */
  noun: string
  /** `noMatch` starts the message when a search finds nothing (default "No one matches"). */
  empty: { hint: string; reset: string; noMatch?: string }
}

type DirectoryProps = {
  copy: DirectoryCopy
  filters: DirectoryFilter[]
  items: DirectoryItem[]
  /** Columns and gaps of the card grid. */
  gridClassName: string
}

const showAll = (filters: DirectoryFilter[]) => Object.fromEntries(filters.map(({ key }) => [key, ALL]))

/** Filters and a search pinned under the header, then every matching card (People and Research pages). */
export function Directory({ copy, filters, items, gridClassName }: DirectoryProps) {
  const [chosen, setChosen] = useState<Record<string, string>>(() => showAll(filters))
  const [query, setQuery] = useState("")
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  const search = query.trim().toLowerCase()
  const filtered = Object.values(chosen).some((value) => value !== ALL)
  const shown = items.filter(
    (item) =>
      filters.every(({ key }) => chosen[key] === ALL || item.groups[key] === chosen[key]) &&
      (!search || item.text.toLowerCase().includes(search))
  )

  // Bring the results back into view when a shorter list leaves them above the bars.
  const showResults = () => scrollBelowBars(resultsRef.current)

  function clear() {
    setChosen(showAll(filters))
    setQuery("")
    showResults()
  }

  return (
    <>
      <StickyBar className="bg-background/96">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3.5 xl:flex-nowrap">
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            {filters.map((filter) => (
              <label key={filter.key} className="flex w-full items-center gap-3 sm:w-auto">
                <span className="shrink-0 text-sm font-semibold text-ink-2">{filter.label}</span>
                <span className="relative flex min-w-0 flex-1 sm:flex-none">
                  <select
                    value={chosen[filter.key]}
                    onChange={(event) => {
                      setChosen({ ...chosen, [filter.key]: event.target.value })
                      showResults()
                    }}
                    aria-label={filter.ariaLabel}
                    className="h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-sm border border-line bg-card pr-[46px] pl-4 text-[15px] font-medium text-foreground transition-colors outline-none hover:border-line-strong focus-visible:border-heading focus-visible:ring-[3px] focus-visible:ring-heading/15 sm:min-w-[260px]"
                  >
                    <option value={ALL}>{filter.all}</option>
                    {/* An option with nothing in it would only ever show the empty state. */}
                    {filter.options
                      .filter(({ value }) => items.some((item) => item.groups[filter.key] === value))
                      .map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    strokeWidth={2.2}
                    className="pointer-events-none absolute top-1/2 right-4 size-[18px] -translate-y-1/2 text-heading"
                  />
                </span>
              </label>
            ))}
          </div>

          <label className="flex h-11 w-full cursor-text items-center gap-2 rounded-sm border border-line bg-card px-4 transition-colors focus-within:border-heading focus-within:ring-[3px] focus-within:ring-heading/15 xl:w-[280px] xl:shrink-0">
            <Search aria-hidden className="size-[18px] shrink-0 text-subtle" />
            <span className="sr-only">{copy.search.label}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                showResults()
              }}
              placeholder={copy.search.placeholder}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-subtle"
            />
          </label>
        </Container>
      </StickyBar>

      <Container className="pt-7">
        <div ref={resultsRef}>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {shown.length} of {items.length} {copy.noun}
          </p>
        </div>

        {shown.length > 0 ? (
          <ul className={cn("relative mt-6 grid", gridClassName)}>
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
            <p className="text-lg font-bold break-words text-heading">
              {search
                ? `${copy.empty.noMatch ?? "No one matches"} “${query.trim()}”`
                : filtered
                  ? `No ${copy.noun} match your filters`
                  : `[PLACEHOLDER] No ${copy.noun} to show`}
            </p>
            <p className="mt-1.5 mb-[18px] text-muted-foreground">{copy.empty.hint}</p>
            <Button
              type="button"
              variant="outline"
              size="brand"
              onClick={clear}
              className="border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"
            >
              {copy.empty.reset}
            </Button>
          </div>
        )}
      </Container>
    </>
  )
}
