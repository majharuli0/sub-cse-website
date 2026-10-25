import { Monitor, Pencil, Sparkles, type LucideIcon } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { AnchorSection } from "@/components/shared/section"
import { FeatureSplit, FeatureText } from "@/features/about/components/feature-split"
import type { AboutPage, HighlightIcon } from "@/features/about/types"

const icons: Record<HighlightIcon, LucideIcon> = { lab: Monitor, specialize: Sparkles, project: Pencil }

/** "Who we are": text beside a photo, with three highlights underneath. */
export function AboutOverview({ id, overview }: { id: string; overview: NonNullable<AboutPage["overview"]> }) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <FeatureSplit media={overview.media}>
        <FeatureText id={`${id}-heading`} feature={overview} />
      </FeatureSplit>

      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {overview.highlights.map((item, i) => {
          const Icon = icons[item.icon]
          return (
            <Reveal as="li" key={item.title} index={i}>
              <div className="flex h-full items-start gap-3.5 rounded-xl border border-line bg-card px-[18px] py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-brand text-brand-foreground">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-heading">{item.title}</p>
                  <p className="mt-0.5 text-[15px] text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </AnchorSection>
  )
}
