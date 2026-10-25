import { Eyebrow } from "@/components/shared/eyebrow"
import { Reveal } from "@/components/shared/reveal"
import { AnchorSection } from "@/components/shared/section"
import { featureBody, MediaFrame } from "@/features/about/components/feature-split"
import type { AboutPage } from "@/features/about/types"
import { cn } from "@/lib/utils"

export function ChairmanMessage({ id, chairman }: { id: string; chairman: NonNullable<AboutPage["chairman"]> }) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <div className="grid items-center gap-7 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
        <MediaFrame
          media={chairman.photo}
          className="aspect-[4/5] w-full max-w-[320px]"
          placeholderClassName="min-h-[360px] max-w-[320px]"
          sizes="320px"
        />

        <Reveal index={1}>
          <h2 id={`${id}-heading`}>
            <Eyebrow className="mb-3">{chairman.eyebrow}</Eyebrow>
          </h2>
          <blockquote>
            <p className="mt-1.5 mb-4 text-lg leading-[1.6] font-medium text-heading sm:text-[22px]">
              &ldquo;{chairman.quote}&rdquo;
            </p>
            {chairman.paragraphs.map((paragraph, i) => (
              <p key={paragraph} className={cn(featureBody, i === 0 && "mt-0")}>
                {paragraph}
              </p>
            ))}
          </blockquote>
          <p className="mt-[22px] flex flex-col border-t border-line pt-4">
            <b className="text-[17px] font-semibold text-heading">{chairman.name}</b>
            <span className="text-sm text-muted-foreground">{chairman.role}</span>
          </p>
        </Reveal>
      </div>
    </AnchorSection>
  )
}
