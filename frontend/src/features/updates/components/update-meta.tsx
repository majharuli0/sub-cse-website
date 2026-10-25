import { formatDate } from "@/features/updates/dates"
import type { BadgeTone, IsoDate } from "@/features/updates/types"
import { cn } from "@/lib/utils"

const tones: Record<BadgeTone, string> = {
  primary: "bg-tint-primary text-heading",
  accent: "bg-tint-accent text-brand-ink",
  warm: "bg-tint-warm text-warm-ink",
}

type UpdateBadgeProps = { tone?: BadgeTone; className?: string; children: React.ReactNode }

/** Small rounded label: a story's category, an event's type, "Pinned". */
export function UpdateBadge({ tone = "primary", className, children }: UpdateBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-[11px] py-[5px] text-[13px] leading-tight font-semibold whitespace-nowrap",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

/** A date as text, marked up as <time> when it is known. */
export function UpdateDate({ date }: { date: IsoDate }) {
  return date ? <time dateTime={date}>{formatDate(date)}</time> : <span>{formatDate(date)}</span>
}

/** Badge and date above a story's title. */
export function UpdateMeta({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground", className)}>
      {children}
    </span>
  )
}
