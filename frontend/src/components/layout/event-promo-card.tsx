import { SmartLink } from "@/components/shared/smart-link"
import type { MegaPromo } from "@/config/site"
import { cn } from "@/lib/utils"

const tones = {
  conference: { card: "bg-[#24164f] text-white", eyebrow: "text-[#ffc94d]", meta: "text-[#d6d0f2]" },
  iupc: { card: "bg-[#f5b820] text-[#12285a]", eyebrow: "text-[#12285a]", meta: "text-[#2a3a68]" },
}

type EventPromoCardProps = {
  promo: MegaPromo
  /** "menu": the desktop Updates panel, with its moving art. "compact": the mobile menu. */
  size?: "menu" | "compact"
  onClick?: () => void
}

/** A featured event (conference, programming contest) with a light shine and a small animated mark. */
export function EventPromoCard({ promo, size = "menu", onClick }: EventPromoCardProps) {
  const tone = tones[promo.tone]
  const compact = size === "compact"

  return (
    <SmartLink
      href={promo.href}
      onClick={onClick}
      className={cn(
        "promo-shine group/promo relative grid items-center overflow-hidden",
        compact
          ? "min-h-11 gap-1 rounded-xl px-3.5 py-3"
          : "min-h-[108px] grid-cols-[minmax(0,1fr)_80px] gap-3.5 rounded-[14px] py-4 pr-[18px] pl-5 transition-[translate,box-shadow] duration-300 hover:-translate-y-[3px] hover:shadow-[0_16px_30px_rgb(18_40_90/0.2)] 3xl:grid-cols-[minmax(0,1fr)_96px]",
        tone.card
      )}
    >
      <span className="relative z-[1] flex min-w-0 flex-col">
        <span
          className={cn(
            "inline-flex items-center gap-[7px] font-semibold tracking-[0.07em] uppercase",
            compact ? "text-[11px]" : "text-xs",
            tone.eyebrow
          )}
        >
          <i aria-hidden className="promo-blink size-[7px] rounded-full bg-current" />
          {promo.eyebrow}
        </span>
        <span
          className={cn(
            "block font-bold tracking-[-0.01em] group-hover/promo:underline group-hover/promo:underline-offset-4",
            compact ? "mt-0.5 text-base leading-tight" : "mt-[5px] text-xl leading-[1.2]"
          )}
        >
          {promo.title}
        </span>
        {!compact && <span className={cn("mt-1 block text-sm", tone.meta)}>{promo.meta}</span>}
      </span>
      {!compact && (
        <span aria-hidden className={cn("promo-art", `promo-art-${promo.tone}`)}>
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
    </SmartLink>
  )
}
