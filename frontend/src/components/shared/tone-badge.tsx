import { cn } from "@/lib/utils"

const tones = {
  primary: "bg-tint-primary text-heading",
  accent: "bg-tint-accent text-brand-ink",
  warm: "bg-tint-warm text-warm-ink",
}

type ToneBadgeProps = { tone?: keyof typeof tones; className?: string; children: React.ReactNode }

/** Small rounded label on a tint: a story's category, an event's type, a project's type, "Pinned". */
export function ToneBadge({ tone = "primary", className, children }: ToneBadgeProps) {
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
