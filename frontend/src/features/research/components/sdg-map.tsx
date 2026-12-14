"use client"

import Image from "next/image"
import { useState } from "react"
import { ExternalLink } from "lucide-react"

import { sdgInfoUrl, sdgs, type Sdg } from "@/features/research/sdg"
import type { SdgNumber } from "@/features/research/types"
import { cn } from "@/lib/utils"

/** A paper or project and the goals it supports. */
export type SdgWork = { kind: "Paper" | "Project"; title: string; sdgs: SdgNumber[] }

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

/** The official UN icon of a goal. */
function SdgIcon({ goal, size, className }: { goal: Sdg; size: number; className?: string }) {
  return (
    <Image
      src={goal.icon}
      alt={`SDG ${goal.n}: ${goal.name}`}
      width={size}
      height={size}
      className={cn("shrink-0 rounded-[6px]", className)}
    />
  )
}

/** Only the goals the lab's work maps to; selecting one lists the work behind it. */
export function SdgMap({ work }: { work: SdgWork[] }) {
  const mapped = sdgs.filter((goal) => work.some((item) => item.sdgs.includes(goal.n)))
  const [chosen, setChosen] = useState<SdgNumber | undefined>(mapped[0]?.n)
  const selected = mapped.find((goal) => goal.n === chosen) ?? mapped[0]

  const counts = (n: SdgNumber) =>
    (["Paper", "Project"] as const)
      .map((kind) => [kind, work.filter((item) => item.kind === kind && item.sdgs.includes(n)).length] as const)
      .filter(([, count]) => count > 0)
      .map(([kind, count]) => plural(count, kind.toLowerCase()))

  return (
    <div className="rounded-[14px] border border-line bg-card p-[18px] shadow-[0_1px_2px_rgb(var(--shadow-color)/0.04)] sm:p-7">
      <p className="max-w-[78ch] text-[15px] leading-[1.65] text-muted-foreground sm:text-base">
        In 2015, UN member states agreed to 17 global{" "}
        <a
          href={sdgInfoUrl}
          target="_blank"
          rel="noopener"
          className="font-medium text-heading underline decoration-line-strong underline-offset-4 hover:decoration-current"
        >
          Sustainable Development Goals (SDGs)
        </a>{" "}
        to end poverty, protect the planet and ensure prosperity for all.{" "}
        {mapped.length
          ? `This lab's work contributes towards ${plural(mapped.length, "goal")}. Select one to see the work behind it.`
          : "This lab's work hasn't been mapped to any SDG yet."}
      </p>

      {selected && (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {mapped.map((goal) => {
              const active = goal.n === selected.n
              return (
                <button
                  key={goal.n}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setChosen(goal.n)}
                  style={{ "--goal": goal.color } as React.CSSProperties}
                  className={cn(
                    "group flex cursor-pointer items-center gap-4 rounded-[12px] border p-2.5 pr-4 text-left transition-[border-color,background-color,box-shadow,translate] duration-200 motion-reduce:transition-none",
                    active
                      ? "border-(--goal) bg-(color:--goal)/6 shadow-[0_0_0_1px_var(--goal)]"
                      : "border-line bg-card hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_8px_20px_rgb(var(--shadow-color)/0.08)] motion-reduce:hover:translate-y-0"
                  )}
                >
                  <SdgIcon goal={goal} size={76} className="size-[68px] sm:size-[76px]" />
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                      <i aria-hidden className="size-2 rounded-full bg-(--goal)" />
                      SDG {goal.n}
                    </span>
                    <span className="mt-0.5 block text-[15px] leading-[1.35] font-semibold text-heading">
                      {goal.name}
                    </span>
                    <span className="mt-1.5 flex flex-wrap gap-1.5">
                      {counts(goal.n).map((label) => (
                        <span
                          key={label}
                          className="rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-ink-2"
                        >
                          {label}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div
            aria-live="polite"
            style={{ "--goal": selected.color } as React.CSSProperties}
            className="mt-5 overflow-hidden rounded-[12px] border border-line"
          >
            <div className="flex items-center gap-4 border-l-[5px] border-(--goal) bg-(color:--goal)/8 px-4 py-4 sm:px-5">
              <SdgIcon goal={selected} size={64} className="size-14 sm:size-16" />
              <div className="min-w-0">
                <b className="block text-lg leading-[1.3] font-semibold text-heading">
                  SDG {selected.n}: {selected.name}
                </b>
                <span className="text-sm text-muted-foreground">{counts(selected.n).join(" · ")}</span>
              </div>
            </div>
            <ul className="flex flex-col divide-y divide-line-soft bg-card">
              {work
                .filter((item) => item.sdgs.includes(selected.n))
                .map((item, i) => (
                  <li
                    key={`${item.title}-${i}`}
                    className="flex flex-col items-start gap-1.5 px-4 py-3.5 text-[15px] leading-[1.45] font-medium text-heading sm:flex-row sm:gap-3 sm:px-5"
                  >
                    <span className="mt-px shrink-0 rounded-full bg-tint-primary px-2.5 py-[3px] text-xs font-semibold text-ink-2">
                      {item.kind}
                    </span>
                    <span>{item.title}</span>
                  </li>
                ))}
            </ul>
          </div>
        </>
      )}

      <p className="mt-5 flex flex-wrap items-center gap-x-1 text-xs leading-[1.5] text-subtle">
        SDG icons by the United Nations. This content has not been approved by the United Nations and does not reflect
        the views of the United Nations or its officials or Member States.
        <a
          href={sdgInfoUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:underline"
        >
          About the goals
          <ExternalLink aria-hidden strokeWidth={2.2} className="size-3" />
        </a>
      </p>
    </div>
  )
}
