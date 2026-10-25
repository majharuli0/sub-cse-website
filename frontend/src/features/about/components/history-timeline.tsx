import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { MediaFrame } from "@/features/about/components/feature-split"
import type { AboutPage } from "@/features/about/types"
import { cn } from "@/lib/utils"

/**
 * Milestones on a vertical line. Year | dot | text | photo from `lg`; the photo drops
 * under the text below that, and on phones the year moves above the text too.
 */
export function HistoryTimeline({ id, history }: { id: string; history: NonNullable<AboutPage["history"]> }) {
  return (
    <AnchorSection id={id}>
      <SectionHeader title={history.title} subtitle={history.subtitle} />

      <ol className="mt-2">
        {history.milestones.map((milestone, i) => (
          <Reveal
            as="li"
            key={`${milestone.year}-${milestone.title}`}
            index={i}
            className="group grid grid-cols-[24px_minmax(0,1fr)] gap-3.5 pb-9 sm:grid-cols-[90px_24px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[110px_24px_minmax(0,1fr)_220px]"
          >
            <p className="col-start-2 text-xl leading-[1.2] font-semibold text-heading sm:col-start-1 sm:text-right sm:text-2xl">
              {milestone.year}
            </p>
            {/* The line runs from this dot to the next one, through the item's bottom padding. */}
            <span
              aria-hidden
              className={cn(
                "relative col-start-1 row-start-1 self-stretch sm:col-start-2 lg:row-span-1",
                "before:absolute before:top-2 before:-bottom-9 before:left-[11px] before:w-0.5 before:bg-line group-last:before:hidden",
                milestone.media ? "row-span-3 sm:row-span-2" : "row-span-2 sm:row-span-1"
              )}
            >
              <i className="absolute top-1.5 left-1 size-4 rounded-full border-[3px] border-brand bg-background" />
            </span>
            <div className="col-start-2 sm:col-start-3">
              <h3 className="text-[19px] leading-[1.3] font-semibold text-foreground">{milestone.title}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-muted-foreground">{milestone.body}</p>
            </div>
            {milestone.media && (
              <div className="col-start-2 sm:col-start-3 lg:col-start-4">
                <MediaFrame
                  media={milestone.media}
                  className="h-[130px]"
                  placeholderClassName="min-h-[130px]"
                  sizes="(min-width: 861px) 220px, 100vw"
                />
              </div>
            )}
          </Reveal>
        ))}
      </ol>
      {history.note && <p className="text-sm text-subtle">{history.note}</p>}
    </AnchorSection>
  )
}
