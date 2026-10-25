import { cn } from "@/lib/utils"

/** Small tinted pill above a heading, e.g. a program's level or "Who we are". */
export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full bg-tint-accent px-3 py-1 text-[13px] font-semibold text-brand-ink",
        className
      )}
    >
      {children}
    </span>
  )
}
