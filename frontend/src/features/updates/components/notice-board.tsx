"use client"

import { useRef, useState } from "react"
import { ExternalLink, FileText, Pin } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { Button } from "@/components/ui/button"
import { ToneBadge } from "@/components/shared/tone-badge"
import { FilterEmpty, FilterSelect, SearchField } from "@/features/updates/components/filter-controls"
import { UpdateDate } from "@/features/updates/components/update-meta"
import { sortNotices } from "@/features/updates/dates"
import type { Notice, NoticesPage } from "@/features/updates/types"
import { cn } from "@/lib/utils"

type NoticeBoardProps = Pick<NoticesPage, "categories" | "notices" | "help">

const ALL = "all"

/** Category filter and search pinned under the header, then the notices (pinned first). */
export function NoticeBoard({ categories, notices, help }: NoticeBoardProps) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState("")
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  const sorted = sortNotices(notices)
  const labelOf = (notice: Notice) => categories.find(({ key }) => key === notice.category)?.label ?? notice.category
  const search = query.trim().toLowerCase()
  const shown = sorted.filter(
    (notice) =>
      (category === ALL || notice.category === category) &&
      (!search || `${notice.title} ${notice.description ?? ""} ${labelOf(notice)}`.toLowerCase().includes(search))
  )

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
            ariaLabel="Filter notices by category"
            value={category}
            options={[{ key: ALL, label: "All notices" }, ...categories]}
            onChange={(value) => {
              setCategory(value)
              showResults()
            }}
          />
          <SearchField
            label="Search notices"
            placeholder="Search notices"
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
            Showing {shown.length} of {notices.length} notices
          </p>
        </div>

        {shown.length > 0 ? (
          <ul className="mt-6 overflow-hidden rounded-md border border-line bg-card">
            <AnimatePresence initial={false}>
              {shown.map((notice) => (
                <m.li
                  key={notice.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-line first:border-t-0"
                >
                  <NoticeRow notice={notice} categoryLabel={labelOf(notice)} />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <FilterEmpty
            title={
              notices.length === 0
                ? "[PLACEHOLDER] No notices to show yet"
                : search
                  ? `No notices match “${query.trim()}”`
                  : "No notices match your filters"
            }
            text="Try another word or category, or clear the search."
            action="Show all notices"
            onAction={clear}
          />
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-md bg-surface p-4 sm:px-6 sm:py-5">
          <div>
            <b className="block text-[17px] text-heading">{help.title}</b>
            <span className="mt-0.5 block text-[15px] text-muted-foreground">{help.text}</span>
          </div>
          <Button
            asChild
            variant="outline"
            size="brand"
            className="w-full border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading sm:w-auto dark:border-line-strong dark:bg-card"
          >
            <a href={help.link.href}>{help.link.label}</a>
          </Button>
        </div>
      </Container>
    </>
  )
}

type NoticeRowProps = { notice: Notice; categoryLabel: string }

const ACTION =
  "inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-sm font-semibold whitespace-nowrap transition-colors"

/**
 * One notice: date, tags, title and description as plain text (it can be selected and copied), with
 * a button for each thing it has: its PDF and its web page, both opening in a new tab. /notices#id
 * scrolls to the notice.
 */
function NoticeRow({ notice, categoryLabel }: NoticeRowProps) {
  const hasActions = !!(notice.file || notice.link)

  return (
    <div
      id={notice.id}
      className={cn(
        "grid scroll-mt-40 items-center gap-2 p-4 sm:px-6 sm:py-5",
        hasActions && "sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-4 lg:grid-cols-[140px_minmax(0,1fr)_auto] lg:gap-6",
        !hasActions && "lg:grid-cols-[140px_minmax(0,1fr)] lg:gap-6",
        notice.pinned && "bg-tint-warm/40"
      )}
    >
      <p className="text-sm font-medium text-muted-foreground sm:col-span-full lg:col-span-1 lg:text-[15px]">
        <UpdateDate date={notice.date} />
      </p>
      <div className="flex min-w-0 flex-col items-start gap-2">
        <div className="flex flex-wrap gap-2">
          {notice.pinned && (
            <ToneBadge tone="warm">
              <Pin aria-hidden strokeWidth={2.2} className="size-3.5" />
              Pinned
            </ToneBadge>
          )}
          <ToneBadge>{categoryLabel}</ToneBadge>
        </div>
        <h3 className="text-[17px] leading-[1.4] font-semibold break-words text-heading sm:text-lg">{notice.title}</h3>
        {notice.description && (
          <p className="text-[15px] leading-[1.6] break-words whitespace-pre-line text-muted-foreground">
            {notice.description}
          </p>
        )}
      </div>
      {hasActions && (
        <div className="flex flex-wrap gap-2 justify-self-start">
          {notice.file && (
            <a
              href={notice.file}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open PDF: ${notice.title} (opens in a new tab)`}
              className={cn(ACTION, "border-warm/25 bg-tint-warm/40 text-warm-ink hover:bg-tint-warm/70")}
            >
              <FileText aria-hidden className="size-4" />
              PDF
            </a>
          )}
          {notice.link && (
            <a
              href={notice.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open link: ${notice.title} (opens in a new tab)`}
              className={cn(ACTION, "border-line-strong bg-card text-heading hover:bg-surface-2")}
            >
              <ExternalLink aria-hidden className="size-4" />
              Open link
            </a>
          )}
        </div>
      )}
    </div>
  )
}
