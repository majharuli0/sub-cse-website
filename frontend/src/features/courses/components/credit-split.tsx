import { Reveal } from "@/components/shared/reveal"
import { SectionHeader } from "@/components/shared/section"
import { CourseSection } from "@/features/courses/components/course-section"
import { CreditBar } from "@/features/courses/components/credit-bar"
import { formatAmount, toneStyle } from "@/features/courses/tones"
import type { Course } from "@/features/courses/types"

export function CreditSplit({ id, credits }: { id: string; credits: NonNullable<Course["credits"]> }) {
  const total = credits.split.reduce((sum, share) => sum + share.credits, 0)

  return (
    <CourseSection id={id}>
      <SectionHeader title={credits.title} subtitle={credits.subtitle} />
      <Reveal>
        <CreditBar split={credits.split} />
      </Reveal>
      <ul className="mt-[22px] grid gap-x-6 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
        {credits.split.map((share, i) => (
          <Reveal as="li" key={share.label} index={i} className="flex items-start gap-2.5">
            <span
              aria-hidden
              className="mt-[5px] size-3 shrink-0 rounded-[3px] bg-(--tone)"
              style={toneStyle(share.tone)}
            />
            <span>
              <span className="block text-[15px] font-medium text-foreground">{share.label}</span>
              <span className="block text-sm text-muted-foreground">
                {formatAmount(share.credits, credits.unit)}, {Math.round((share.credits / total) * 100)}%
              </span>
            </span>
          </Reveal>
        ))}
      </ul>
      <p className="mt-[22px] text-[15px] text-muted-foreground">{credits.note}</p>
    </CourseSection>
  )
}
