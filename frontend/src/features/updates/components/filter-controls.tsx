import { ChevronDown, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { FilterOption } from "@/features/updates/types"
import { cn } from "@/lib/utils"

// The filter bar's pieces on the Updates pages (same look as the faculty directory's).

type FilterSelectProps = {
  label: string
  /** Read by screen readers in place of `label`, e.g. "Filter news by category". */
  ariaLabel: string
  value: string
  options: FilterOption[]
  onChange: (value: string) => void
  className?: string
}

/** A labelled select: "Category [All news ▾]". Full width on phones. */
export function FilterSelect({ label, ariaLabel, value, options, onChange, className }: FilterSelectProps) {
  return (
    <label className={cn("flex w-full items-center gap-3 sm:w-auto", className)}>
      <span className="shrink-0 text-sm font-semibold text-ink-2">{label}</span>
      <span className="relative flex min-w-0 flex-1 sm:flex-none">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={ariaLabel}
          className="h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-sm border border-line bg-card pr-[46px] pl-4 text-[15px] font-medium text-foreground transition-colors outline-none hover:border-line-strong focus-visible:border-heading focus-visible:ring-[3px] focus-visible:ring-heading/15 sm:min-w-[260px]"
        >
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
  )
}

type SearchFieldProps = { label: string; placeholder: string; value: string; onChange: (value: string) => void }

/** Search box: full width until `xl`, then 280px at the end of the bar. */
export function SearchField({ label, placeholder, value, onChange }: SearchFieldProps) {
  return (
    <label className="flex h-11 w-full cursor-text items-center gap-2 rounded-sm border border-line bg-card px-4 transition-colors focus-within:border-heading focus-within:ring-[3px] focus-within:ring-heading/15 xl:w-[280px] xl:shrink-0">
      <Search aria-hidden className="size-[18px] shrink-0 text-subtle" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-subtle"
      />
    </label>
  )
}

type FilterEmptyProps = { title: string; text: string; action?: string; onAction?: () => void }

/** Shown in place of the results when nothing matches, with a button when there's something to do. */
export function FilterEmpty({ title, text, action, onAction }: FilterEmptyProps) {
  return (
    <div className="mt-8 rounded-md border border-dashed border-line-strong px-6 py-10 text-center">
      <p className="text-lg font-bold break-words text-heading">{title}</p>
      <p className={cn("mt-1.5 text-muted-foreground", action && onAction && "mb-[18px]")}>{text}</p>
      {action && onAction && (
        <Button
          type="button"
          variant="outline"
          size="brand"
          onClick={onAction}
          className="border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"
        >
          {action}
        </Button>
      )}
    </div>
  )
}
