"use client"

import { useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { FilterEmpty, FilterSelect, SearchField } from "@/features/updates/components/filter-controls"
import { NewsCard, NewsFeature } from "@/features/updates/components/news-card"
import type { NewsCategory, NewsStory } from "@/features/updates/types"

type NewsDirectoryProps = { categories: NewsCategory[]; stories: NewsStory[] }

const ALL = "all"
const EASE = [0.2, 0.7, 0.2, 1] as const

/** Category filter and search pinned under the header, then the newest match large and the rest as cards. */
export function NewsDirectory({ categories, stories }: NewsDirectoryProps) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState("")
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  // A category with no stories would only ever show the empty state.
  const used = categories.filter(({ key }) => stories.some((story) => story.category === key))
  const options = [{ key: ALL, label: "All news" }, ...used]
  const categoryOf = (story: NewsStory) =>
    categories.find(({ key }) => key === story.category) ?? { key: story.category, label: "", tone: "primary" as const }

  const search = query.trim().toLowerCase()
  const shown = stories.filter(
    (story) =>
      (category === ALL || story.category === category) &&
      (!search || `${story.title} ${story.excerpt}`.toLowerCase().includes(search))
  )
  const [feature, ...rest] = shown

  // Bring the results back into view when a shorter list leaves them above the bars.
  const showResults = () => scrollBelowBars(resultsRef.current)

  function clear() {
    setCategory(ALL)
    setQuery("")
    showResults()
  }

  return (
    <>
      <StickyBar className="bg-background/96">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3.5 xl:flex-nowrap">
          <FilterSelect
            label="Category"
            ariaLabel="Filter news by category"
            value={category}
            options={options}
            onChange={(value) => {
              setCategory(value)
              showResults()
            }}
          />
          <SearchField
            label="Search news"
            placeholder="Search stories"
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
            Showing {shown.length} of {stories.length} stories
          </p>
        </div>

        {feature ? (
          <>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={feature.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="mt-6"
              >
                <NewsFeature story={feature} category={categoryOf(feature)} />
              </m.div>
            </AnimatePresence>

            {rest.length > 0 && (
              <ul className="relative mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {rest.map((story) => (
                    <m.li
                      key={story.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="min-w-0"
                    >
                      <NewsCard story={story} category={categoryOf(story)} />
                    </m.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </>
        ) : (
          <FilterEmpty
            title={
              stories.length === 0
                ? "[PLACEHOLDER] No stories to show yet"
                : search
                  ? `No stories match “${query.trim()}”`
                  : "No stories match your filters"
            }
            text="Try another word or category, or clear the search."
            action="Show all news"
            onAction={clear}
          />
        )}
      </Container>
    </>
  )
}
