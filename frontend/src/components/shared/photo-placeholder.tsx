import { Camera } from "lucide-react"

import { cn } from "@/lib/utils"

/** Marks where a photo is still needed. `caption` says what the photo should show. */
export function PhotoPlaceholder({ caption, className }: { caption: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${caption}`}
      className={cn(
        "stripe-placeholder flex w-full flex-col items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-dashed border-line-strong p-4 text-center text-muted-foreground",
        className
      )}
    >
      <Camera aria-hidden strokeWidth={1.6} className="size-7 text-subtle" />
      <b className="text-sm font-semibold text-ink-2">Photo needed</b>
      <span className="line-clamp-3 max-w-[240px] text-[13px] leading-[1.4]">{caption}</span>
    </div>
  )
}
