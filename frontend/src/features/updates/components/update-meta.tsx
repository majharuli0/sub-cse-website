import { formatDate } from "@/features/updates/dates"
import type { IsoDate } from "@/features/updates/types"
import { cn } from "@/lib/utils"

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
