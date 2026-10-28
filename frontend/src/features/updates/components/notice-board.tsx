"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import { FileText, Pin } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { Button } from "@/components/ui/button"
import { ToneBadge } from "@/components/shared/tone-badge"
import { FilterEmpty, FilterSelect, SearchField } from "@/features/updates/components/filter-controls"
import { NoticeViewer } from "@/features/updates/components/notice-viewer"
import { UpdateDate } from "@/features/updates/components/update-meta"
import { sortNotices } from "@/features/updates/dates"
import type { Notice, NoticesPage } from "@/features/updates/types"
import { cn } from "@/lib/utils"

type NoticeBoardProps = Pick<NoticesPage, "categories" | "notices" | "help" | "preview">

const ALL = "all"

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}
/** The URL's #fragment: a link to /notices#id opens that notice. */
function useHash() {
  return useSyncExternalStore(
    subscribeHash,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => ""
  )
}

/** Category filter and search pinned under the header, the notices (pinned first) and a viewer for each PDF. */
export function NoticeBoard({ categories, notices, help, preview }: NoticeBoardProps) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState("")
  // The open notice is the one in the URL's #id: opening one writes it there, so it can be shared.
  const hash = useHash()
  const [, rerender] = useState(0)
  const lastOpened = useRef<string | null>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  const sorted = sortNotices(notices)
  const labelOf = (notice: Notice) => categories.find(({ key }) => key === notice.category)?.label ?? notice.category
  const search = query.trim().toLowerCase()
  const shown = sorted.filter(
    (notice) =>
      (category === ALL || notice.category === category) &&
      (!search || `${notice.title} ${labelOf(notice)}`.toLowerCase().includes(search))
  )
  const current = notices.find((notice) => notice.id === hash) ?? null

  // replaceState doesn't fire "hashchange", so re-render to read the new hash.
  function setHash(id: string | null) {
    const { pathname, search: params } = window.location
    window.history.replaceState(window.history.state, "", id ? `#${id}` : `${pathname}${params}`)
    rerender((n) => n + 1)
  }

  function open(notice: Notice) {
    lastOpened.current = notice.id
    setHash(notice.id)
  }

  // Back to the notice's row (it may have opened from a link, with no row focused before).
  function restoreFocus(event: Event) {
    const row = document.querySelector<HTMLElement>(`[data-notice="${lastOpened.current ?? current?.id}"]`)
    if (!row) return
    event.preventDefault()
    row.focus()
  }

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
                  <NoticeRow notice={notice} categoryLabel={labelOf(notice)} onOpen={() => open(notice)} />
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

      <NoticeViewer
        notice={current}
        categoryLabel={current ? labelOf(current) : ""}
        preview={preview}
        onClose={() => setHash(null)}
        onCloseAutoFocus={restoreFocus}
      />
    </>
  )
}

type NoticeRowProps = { notice: Notice; categoryLabel: string; onOpen: () => void }

/** One notice: date, tags and title, opening the viewer. */
function NoticeRow({ notice, categoryLabel, onOpen }: NoticeRowProps) {
  return (
    <button
      type="button"
      data-notice={notice.id}
      aria-haspopup="dialog"
      onClick={onOpen}
      className={cn(
        "group block min-h-11 w-full p-4 text-left transition-colors sm:px-6 sm:py-5",
        notice.pinned ? "bg-tint-warm/40 hover:bg-tint-warm/65" : "hover:bg-surface-2"
      )}
    >
      <span className="grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-4 lg:grid-cols-[140px_minmax(0,1fr)_auto] lg:gap-6">
        <span className="text-sm font-medium text-muted-foreground sm:col-span-full lg:col-span-1 lg:text-[15px]">
          <UpdateDate date={notice.date} />
        </span>
        <span className="flex min-w-0 flex-col items-start gap-2">
          <span className="flex flex-wrap gap-2">
            {notice.pinned && (
              <ToneBadge tone="warm">
                <Pin aria-hidden strokeWidth={2.2} className="size-3.5" />
                Pinned
              </ToneBadge>
            )}
            <ToneBadge>{categoryLabel}</ToneBadge>
          </span>
          <span className="text-[17px] leading-[1.4] font-semibold break-words text-heading group-hover:underline group-hover:underline-offset-4 sm:text-lg">
            {notice.title}
          </span>
        </span>
        <span className="inline-flex h-9 items-center gap-1.5 justify-self-start rounded-sm border border-warm/25 bg-tint-warm/40 px-3 text-sm font-semibold whitespace-nowrap text-warm-ink">
          <FileText aria-hidden className="size-4" />
          PDF
        </span>
      </span>
    </button>
  )
}
