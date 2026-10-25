import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { MediaFrame } from "@/features/about/components/feature-split"
import type { FacilitiesPage } from "@/features/about/types"

/** Grid of campus spaces, each a photo with a title and a line of text. */
export function CampusSpaces({ id, campus }: { id: string; campus: NonNullable<FacilitiesPage["campus"]> }) {
  return (
    <AnchorSection id={id}>
      <SectionHeader eyebrow={campus.eyebrow} title={campus.title} />
      <ul className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
        {campus.spaces.map((space, i) => (
          <Reveal as="li" key={space.title} index={i}>
            <MediaFrame
              media={space.media}
              className="h-[190px]"
              placeholderClassName="min-h-[190px]"
              sizes="(min-width: 861px) 390px, (min-width: 561px) 50vw, 100vw"
            />
            <h3 className="mt-3 text-[17px] font-semibold text-heading">{space.title}</h3>
            <p className="mt-1 text-sm leading-[1.55] text-muted-foreground">{space.description}</p>
          </Reveal>
        ))}
      </ul>
    </AnchorSection>
  )
}
