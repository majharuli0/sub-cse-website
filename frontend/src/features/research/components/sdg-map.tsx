"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"

import { sdgInfoUrl, sdgs, sdgStyle } from "@/features/research/sdg"
import type { SdgNumber } from "@/features/research/types"
import { cn } from "@/lib/utils"

/** A paper or project and the goals it supports. */
export type SdgWork = { kind: "Paper" | "Project"; title: string; sdgs: SdgNumber[] }

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

/** All 17 goals, the lab's mapped ones in color; selecting one lists the work behind it. */
export function SdgMap({ work }: { work: SdgWork[] }) {
  const mapped = sdgs.filter((goal) => work.some((item) => item.sdgs.includes(goal.n)))
  const [chosen, setChosen] = useState<SdgNumber | undefined>(mapped[0]?.n)
  const selected = mapped.find((goal) => goal.n === chosen) ?? mapped[0]

  const countFor = (n: SdgNumber) => {
    const papers = work.filter((item) => item.kind === "Paper" && item.sdgs.includes(n)).length
    const projects = work.filter((item) => item.kind === "Project" && item.sdgs.includes(n)).length
    return [papers && plural(papers, "paper"), projects && plural(projects, "project")].filter(Boolean).join(", ")
  }

  const stats = [
    { value: mapped.length, label: "of 17 goals" },
    { value: work.filter((item) => item.kind === "Paper" && item.sdgs.length).length, label: "papers mapped" },
    { value: work.filter((item) => item.kind === "Project" && item.sdgs.length).length, label: "projects mapped" },
  ]

  return (
    <div className="rounded-[14px] border border-line bg-card p-[18px] shadow-[0_1px_2px_rgb(var(--shadow-color)/0.04)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-line-soft pb-5">
        <div className="flex w-full gap-3 sm:w-auto sm:flex-wrap">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-0 flex-1 rounded-[12px] bg-surface px-3 py-2.5 sm:min-w-[120px] sm:flex-none sm:px-[18px] sm:py-3"
            >
              <b className="block text-[22px] leading-[1.2] font-semibold text-heading sm:text-[26px]">{stat.value}</b>
              <span className="text-[13px] text-muted-foreground sm:text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
        <div aria-hidden className="flex gap-[18px] text-sm text-ink-2">
          <span className="inline-flex items-center gap-2">
            <i className="size-3.5 rounded-[3px] bg-[linear-gradient(90deg,#E5243B_0_33%,#4C9F38_33%_66%,#00689D_66%)]" />
            Mapped goal
          </span>
          <span className="inline-flex items-center gap-2">
            <i className="size-3.5 rounded-[3px] border border-line-strong bg-surface" />
            Not mapped yet
          </span>
        </div>
      </div>

      <p className="mt-5 mb-3.5 text-[15px] text-muted-foreground">Select a goal to see the work behind it.</p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5 xl:grid-cols-6">
        {sdgs.map((goal) => {
          const on = mapped.includes(goal)
          const body = (
            <>
              <span className={cn("text-2xl leading-none font-bold sm:text-[30px]", !on && "text-subtle/60")}>
                {goal.n}
              </span>
              <span className="text-[13px] leading-[1.3] font-semibold sm:text-sm">{goal.name}</span>
              <span className="mt-auto text-xs font-medium opacity-90">{on ? countFor(goal.n) : "Not mapped yet"}</span>
            </>
          )
          const tile =
            "relative flex min-h-[112px] flex-col items-start gap-1 rounded-[10px] p-3 text-left sm:min-h-[132px] sm:p-3.5"
          return on ? (
            <button
              key={goal.n}
              type="button"
              aria-pressed={goal.n === selected?.n}
              onClick={() => setChosen(goal.n)}
              style={sdgStyle(goal)}
              className={cn(
                tile,
                "cursor-pointer transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgb(var(--shadow-color)/0.18)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                goal.n === selected?.n && "shadow-[0_0_0_3px_var(--card),0_0_0_6px_var(--heading)]"
              )}
            >
              {body}
            </button>
          ) : (
            <div
              key={goal.n}
              className={cn(tile, "border border-dashed border-line-strong bg-surface text-muted-foreground")}
            >
              {body}
            </div>
          )
        })}
        <a
          href={sdgInfoUrl}
          target="_blank"
          rel="noopener"
          className="group flex min-h-[112px] flex-col items-start justify-end gap-1 rounded-[10px] bg-panel p-3 text-white sm:min-h-[132px] sm:p-3.5"
        >
          <span className="text-[13px] leading-[1.3] font-semibold group-hover:underline group-hover:underline-offset-4 sm:text-sm">
            About the 17 goals
          </span>
          <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium opacity-90">
            UN 2030 Agenda
            <ExternalLink aria-hidden strokeWidth={2.2} className="size-3.5" />
          </span>
        </a>
      </div>

      {selected && (
        <div
          aria-live="polite"
          className="mt-5 rounded-[12px] border border-line bg-surface px-[18px] py-5 sm:px-[22px]"
        >
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden
              style={sdgStyle(selected)}
              className="grid size-[52px] shrink-0 place-items-center rounded-[10px] text-2xl font-bold"
            >
              {selected.n}
            </span>
            <div>
              <b className="block text-lg leading-[1.3] font-semibold text-heading">
                SDG {selected.n}: {selected.name}
              </b>
              <span className="text-sm text-muted-foreground">{countFor(selected.n)}</span>
            </div>
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            {work
              .filter((item) => item.sdgs.includes(selected.n))
              .map((item, i) => (
                <li
                  key={`${item.title}-${i}`}
                  className="flex flex-col items-start gap-1.5 rounded-sm border border-line bg-card px-3.5 py-3 text-[15px] leading-[1.45] font-medium text-heading sm:flex-row sm:gap-3"
                >
                  <span className="mt-px shrink-0 rounded-full bg-tint-primary px-2.5 py-[3px] text-xs font-semibold text-ink-2">
                    {item.kind}
                  </span>
                  <span>{item.title}</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  )
}
