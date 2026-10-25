"use client"

import { m } from "motion/react"

import { toneStyle } from "@/features/courses/tones"
import type { CreditShare } from "@/features/courses/types"

const EASE = [0.2, 0.65, 0.3, 1] as const

/** Stacked bar of the credit split; each segment grows in from the left. The legend carries the numbers. */
export function CreditBar({ split }: { split: CreditShare[] }) {
  return (
    <m.div
      aria-hidden
      className="flex h-[18px] gap-[3px] overflow-hidden rounded-full"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {split.map((share, i) => (
        <m.span
          key={share.label}
          className="origin-left bg-(--tone)"
          style={{ ...toneStyle(share.tone), flex: `${share.credits} 1 0` }}
          variants={{
            hidden: { scaleX: 0 },
            shown: { scaleX: 1, transition: { duration: 0.7, ease: EASE, delay: 0.15 + i * 0.07 } },
          }}
        />
      ))}
    </m.div>
  )
}
