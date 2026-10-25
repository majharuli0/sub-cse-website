"use client"

import { useRef, useState } from "react"
import { ChevronDown, Search } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { Button } from "@/components/ui/button"
import { FacultyCard } from "@/features/people/components/faculty-card"
import type { FacultyGroup, FacultyMember } from "@/features/people/types"

type FacultyDirectoryProps = { groups: FacultyGroup[]; members: FacultyMember[] }

const ALL = "all"

/** Role filter and search pinned under the header, then every match as a card. */
export function FacultyDirectory({ groups, members }: FacultyDirectoryProps) {
  const [group, setGroup] = useState(ALL)
  const [query, setQuery] = useState("")
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  // A role with nobody in it would only ever show the empty state.
  const options = groups.filter(({ key }) => members.some((member) => member.group === key))
  const search = query.trim().toLowerCase()
  const shown = members.filter(
    (member) =>
      (group === ALL || member.group === group) &&
      (!search || `${member.name} ${member.role} ${member.tag}`.toLowerCase().includes(search))
  )

  // Bring the results back into view when a shorter list leaves them above the bars.
  const showResults = () => scrollBelowBars(resultsRef.current)

  function clear() {
    setGroup(ALL)
    setQuery("")
    showResults()
  }

  return (
    <>
      <StickyBar className="bg-background/96">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3.5 xl:flex-nowrap">
          <label className="flex w-full items-center gap-3 sm:w-auto">
            <span className="text-sm font-semibold text-ink-2">Role</span>
            <span className="relative flex flex-1 sm:flex-none">
              <select
                value={group}
                onChange={(event) => {
                  setGroup(event.target.value)
                  showResults()
                }}
                aria-label="Filter faculty by role"
                className="h-11 w-full min-w-0 cursor-pointer appearance-none rounded-sm border border-line bg-card pr-[46px] pl-4 text-[15px] font-medium text-foreground transition-colors outline-none hover:border-line-strong focus-visible:border-heading focus-visible:ring-[3px] focus-visible:ring-heading/15 sm:min-w-[260px]"
              >
                <option value={ALL}>All roles</option>
                {options.map((option) => (
                  <option key={option.key} value={option.key}>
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

          <label className="flex h-11 w-full cursor-text items-center gap-2 rounded-sm border border-line bg-card px-4 transition-colors focus-within:border-heading focus-within:ring-[3px] focus-within:ring-heading/15 xl:w-[280px] xl:shrink-0">
            <Search aria-hidden className="size-[18px] shrink-0 text-subtle" />
            <span className="sr-only">Search faculty by name</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                showResults()
              }}
              placeholder="Search by name or field"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-subtle"
            />
          </label>
        </Container>
      </StickyBar>

      <Container className="pt-7">
        <div ref={resultsRef}>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {shown.length} of {members.length} faculty members
          </p>
        </div>

        {shown.length > 0 ? (
          <ul className="relative mt-6 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((member) => (
                <m.li
                  key={member.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  className="min-w-0"
                >
                  <FacultyCard member={member} layout="grid" />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="mt-8 rounded-md border border-dashed border-line-strong px-6 py-10 text-center">
            <p className="text-lg font-bold break-words text-heading">
              {search ? `No one matches “${query.trim()}”` : "[PLACEHOLDER] No faculty members to show"}
            </p>
            <p className="mt-1.5 mb-[18px] text-muted-foreground">Try another name or field, or clear the search.</p>
            <Button
              type="button"
              variant="outline"
              size="brand"
              onClick={clear}
              className="border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"
            >
              Show all faculty
            </Button>
          </div>
        )}
      </Container>
    </>
  )
}
