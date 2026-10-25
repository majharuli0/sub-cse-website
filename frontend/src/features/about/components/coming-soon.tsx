import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { MediaFrame } from "@/features/about/components/feature-split"
import type { FacilitiesPage } from "@/features/about/types"

/** Planned facilities: a photo or render beside a grid of tagged cards. */
export function ComingSoon({ id, content }: { id: string; content: NonNullable<FacilitiesPage["comingSoon"]> }) {
  return (
    <AnchorSection id={id}>
      <SectionHeader eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} />
      <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
        <MediaFrame media={content.media} className="aspect-[4/3]" placeholderClassName="min-h-[320px]" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {content.items.map((item, i) => (
            <Reveal as="li" key={item.title} index={i} className="rounded-xl border border-line p-4">
              <span className="inline-block rounded-full bg-tint-warm px-2.5 py-[3px] text-xs font-semibold text-warm">
                {content.tag}
              </span>
              <h3 className="mt-2 text-[17px] font-semibold text-heading">{item.title}</h3>
              <p className="mt-1 text-sm leading-[1.55] text-muted-foreground">{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </AnchorSection>
  )
}
