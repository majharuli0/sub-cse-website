"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { EventCard } from "@/features/updates/components/event-card"
import { FilterEmpty, FilterSelect, SearchField } from "@/features/updates/components/filter-controls"
import { isoToday, isUpcoming, pastEvents, upcomingEvents } from "@/features/updates/dates"
import type { FilterOption, UpdateEvent } from "@/features/updates/types"

type EventDirectoryProps = {
  types: FilterOption[]
  events: UpdateEvent[]
  /** The date the page was built with (features/updates/data/today.ts). */
  today: string
}

type When = "all" | "up" | "past"

const ALL = "all"
const WHEN: FilterOption[] = [
  { key: "all", label: "All events" },
  { key: "up", label: "Upcoming events" },
  { key: "past", label: "Past events" },
]

const noop = () => () => {}
/**
 * Today's date: the build's while the page hydrates, then the visitor's (in Bangladesh time), so a
 * page built days ago still moves finished events to "Past events".
 */
function useToday(buildDate: string) {
  return useSyncExternalStore(noop, isoToday, () => buildDate)
}

/** Upcoming/past switch, type filter and search pinned under the header, then the matching events. */
export function EventDirectory({ types, events, today: buildDate }: EventDirectoryProps) {
  const [when, setWhen] = useState<When>("up")
  const [type, setType] = useState(ALL)
  const [query, setQuery] = useState("")
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()
  const today = useToday(buildDate)

  // "All" lists upcoming events (soonest first), then past ones (newest first).
  const upcoming = upcomingEvents(events, today)
  const past = pastEvents(events, today)
  const pool = when === "up" ? upcoming : when === "past" ? past : [...upcoming, ...past]
  const search = query.trim().toLowerCase()
  const shown = pool.filter(
    (event) =>
      (type === ALL || event.type === type) &&
      (!search || `${event.title} ${event.text} ${event.venue}`.toLowerCase().includes(search))
  )
  const typeLabel = (event: UpdateEvent) => types.find(({ key }) => key === event.type)?.label ?? ""

  // Bring the results back into view when a shorter list leaves them above the bars.
  const showResults = () => scrollBelowBars(resultsRef.current)

  function show(next: When) {
    setWhen(next)
    showResults()
  }

  function clear() {
    setType(ALL)
    setQuery("")
    showResults()
  }

  return (
    <>
      <StickyBar className="bg-background/96">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3.5 xl:flex-nowrap">
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            <FilterSelect
              label="Show"
              ariaLabel="Show upcoming or past events"
              value={when}
              options={WHEN}
              onChange={(value) => show(value as When)}
            />
            {/* Types are the event categories in use, so there's no filter until events have one. */}
            {types.length > 0 && (
              <FilterSelect
                label="Type"
                ariaLabel="Filter events by type"
                value={type}
                options={[{ key: ALL, label: "All types" }, ...types]}
                onChange={(value) => {
                  setType(value)
                  showResults()
                }}
              />
            )}
          </div>
          <SearchField
            label="Search events"
            placeholder="Search events"
            value={query}
            onChange={(value) => {
              setQuery(value)
              showResults()
            }}
          />
        </Container>
      </StickyBar>

      <Container className="pt-7">
        <div ref={resultsRef}>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {shown.length} of {pool.length} {when === "up" ? "upcoming " : when === "past" ? "past " : ""}
            events
          </p>
        </div>

        {shown.length > 0 ? (
          <ul className="relative mt-6 flex flex-col gap-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((event) => (
                <m.li
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <EventCard event={event} typeLabel={typeLabel(event)} upcoming={isUpcoming(event, today)} />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : pool.length === 0 ? (
          // Nothing at all on this side (e.g. no upcoming events right now): offer the other side.
          when === "all" ? (
            <FilterEmpty title="No events yet" text="Contests, seminars and fairs are posted here." />
          ) : when === "up" ? (
            <FilterEmpty
              title="No upcoming events right now"
              text="New contests, seminars and fairs are posted here. Meanwhile, look back at what happened."
              action="See past events"
              onAction={() => show("past")}
            />
          ) : (
            <FilterEmpty
              title="No past events yet"
              text="Events show here once they have taken place."
              action="See upcoming events"
              onAction={() => show("up")}
            />
          )
        ) : (
          <FilterEmpty
            title={search ? `No events match “${query.trim()}”` : "No events match your filters"}
            text="Try another word or category, or clear the search."
            action="Show all events"
            onAction={clear}
          />
        )}
      </Container>
    </>
  )
}
