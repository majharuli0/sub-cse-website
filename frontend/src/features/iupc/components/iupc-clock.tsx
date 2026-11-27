"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"

import { useIupc } from "@/features/iupc/content"
import type { IupcContent } from "@/features/iupc/data/iupc"
import { cn } from "@/lib/utils"

const DAY = 86_400_000

/**
 * The current time, ticking every `everyMs`. Null until the page has loaded in the browser, so the
 * server render (cached for days) never shows a stale countdown and hydration always matches.
 */
function useNow(everyMs: number) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const id = setInterval(tick, everyMs)
    return () => clearInterval(id)
  }, [everyMs])
  return now
}

const pad = (n: number) => String(n).padStart(2, "0")

/** "Registration open" pill above the title. */
export function RegistrationStatus() {
  const { registration } = useIupc().page
  const now = useNow(60_000)
  const open = registration.open && (now === null || now < registration.deadline)
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full py-[7px] pr-3.5 pl-3 text-sm font-semibold",
        open ? "bg-(--ix-ok) text-(--ix-ok-ink)" : "bg-(--ix-chip) text-(--ix-muted)"
      )}
    >
      <span aria-hidden className={cn("live-dot", open ? "text-[#1e9e57]" : "text-(--ix-subtle)")} />
      {open ? `Registration open, ${registration.closesLabel}` : "Registration closed"}
    </p>
  )
}

/** Next milestone still to come (its day not over yet). */
function nextMilestone(now: number, milestones: IupcContent["page"]["milestones"]) {
  return milestones.find((m) => m.at + DAY > now)
}

/** Countdown to the registration deadline, with how much of the window is gone and what's next. */
export function RegistrationClock({ noticeHref }: { noticeHref: string }) {
  const { page: iupcPage } = useIupc()
  const { registration, milestones } = iupcPage
  const now = useNow(1000)
  const left = now === null ? null : Math.max(0, registration.deadline - now)
  const open = registration.open && (left === null || left > 0)
  const parts =
    left === null
      ? ["--", "--", "--", "--"]
      : [
          pad(Math.floor(left / DAY)),
          pad(Math.floor(left / 3_600_000) % 24),
          pad(Math.floor(left / 60_000) % 60),
          pad(Math.floor(left / 1000) % 60),
        ]
  const units = ["Days", "Hours", "Min", "Sec"]
  const pct =
    now === null
      ? 0
      : Math.min(
          100,
          Math.max(0, Math.round(((now - registration.opened) / (registration.deadline - registration.opened)) * 100))
        )
  const next = now === null ? undefined : nextMilestone(now, milestones)

  return (
    <aside
      aria-label="Registration countdown"
      className="relative flex flex-col gap-[18px] overflow-hidden rounded-[22px] bg-(--ix-panel) p-5 text-white sm:p-[26px]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[50px] -right-[50px] size-[170px] rounded-full border-[22px] border-[#ffb800]/18"
      />
      <div className="relative flex flex-col gap-1">
        <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-[0.12em] text-(--ix-amber-ink) uppercase">
          <i aria-hidden className="promo-blink size-[7px] rounded-full bg-(--ix-amber)" />
          {open ? "Registration closes in" : "Registration is closed"}
        </span>
        <b className="text-xl font-semibold">{registration.deadlineLabel}</b>
      </div>

      {/* Announced once a minute, not every second. */}
      <div
        role="timer"
        aria-label={
          left === null
            ? "Time left to register"
            : open
              ? `${parts[0]} days, ${parts[1]} hours and ${parts[2]} minutes until registration closes`
              : "Registration is closed"
        }
        className="relative grid grid-cols-4 gap-2"
      >
        {parts.map((value, i) => (
          <div
            key={units[i]}
            aria-hidden
            className="rounded-[14px] bg-(--ix-panel-2) px-0.5 pt-2.5 pb-2 text-center sm:px-1.5 sm:pt-3.5 sm:pb-2.5"
          >
            <b className="block font-(family-name:--font-code) text-[28px] leading-none font-bold tabular-nums sm:text-[40px]">
              {value}
            </b>
            <span className="mt-1.5 block text-[11.5px] font-semibold tracking-widest text-(--ix-on-panel-muted) uppercase">
              {units[i]}
            </span>
          </div>
        ))}
      </div>

      <div>
        <div className="h-2 overflow-hidden rounded-full bg-(--ix-panel-2)">
          <i
            className="block h-full rounded-full bg-(--ix-amber) transition-[width] duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2 flex flex-col justify-between gap-0.5 text-[13px] text-(--ix-on-panel-muted) sm:flex-row sm:gap-3">
          <span>{registration.openedLabel}</span>
          <span>{now === null ? "" : `${pct}% of the registration window gone`}</span>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 rounded-[14px] border border-(--ix-panel-line) px-4 py-3.5">
        <span className="col-span-full text-xs font-semibold tracking-widest text-(--ix-on-panel-muted) uppercase">
          Next milestone
        </span>
        <b className="text-[17px]">{now === null ? " " : (next?.label ?? "Contest finished")}</b>
        <span className="self-center font-(family-name:--font-code) text-sm text-(--ix-amber-ink)">{next?.date}</span>
      </div>

      <a
        href={noticeHref}
        className="group flex min-h-12 items-center gap-2.5 rounded-xl bg-white px-3.5 text-[14.5px] font-semibold text-[#0b1220]"
      >
        <span className="rounded-full bg-[#fff1c7] px-[9px] py-[3px] text-[11.5px] font-bold tracking-[0.06em] text-[#6b4a00] uppercase">
          Notice
        </span>
        <span className="min-w-0 flex-1 group-hover:underline">{iupcPage.latestNotice}</span>
        <ArrowRight aria-hidden className="size-4 shrink-0" />
      </a>
    </aside>
  )
}

/** The six dates, as a line with a dot per date: done, next (highlighted) or to come. */
export function Milestones() {
  const { milestones } = useIupc().page
  const now = useNow(60_000)
  const next = now === null ? undefined : nextMilestone(now, milestones)

  return (
    <ol
      aria-label="Important dates"
      className="mt-10 -mr-[18px] flex [scrollbar-width:none] overflow-x-auto pr-[18px] sm:mr-0 sm:grid sm:grid-cols-3 sm:gap-y-[22px] sm:overflow-visible sm:pr-0 xl:grid-cols-6"
    >
      {milestones.map((m, i) => {
        const done = now !== null && m.at + DAY <= now
        const isNext = m === next
        const last = i === milestones.length - 1
        return (
          <li
            key={m.label}
            className={cn(
              "relative flex shrink-0 basis-[150px] flex-col gap-[3px] pt-[22px] pr-3.5",
              "before:absolute before:inset-x-0 before:top-1.5 before:h-[3px]",
              done ? "before:bg-(--ix-heading)" : "before:bg-(--ix-line)"
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-0 left-0 z-[1] size-[15px] rounded-full border-[3px]",
                done && "border-(--ix-heading) bg-(--ix-heading)",
                isNext && "border-(--ix-amber) bg-(--ix-amber) shadow-[0_0_0_5px_rgb(255_184_0/0.28)]",
                !done &&
                  !isNext &&
                  (last ? "border-(--ix-heading) bg-(--ix-card)" : "border-(--ix-line-strong) bg-(--ix-card)")
              )}
            />
            <span className="text-[13px] font-semibold text-(--ix-muted)">{m.label}</span>
            <span className="text-base font-bold text-(--ix-heading)">{m.date}</span>
            <span
              className={cn(
                "text-[12.5px]",
                isNext ? "font-semibold text-[#8a5a00] dark:text-(--ix-amber-ink)" : "text-(--ix-subtle)"
              )}
            >
              {done ? "Done" : isNext ? `Up next, ${m.weekday}` : m.weekday}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
