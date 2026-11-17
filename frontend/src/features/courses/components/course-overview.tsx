import { Award, BookOpen, ChartColumn, Monitor, PencilRuler, Sparkles, Users, type LucideIcon } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, sectionTitle } from "@/components/shared/section"
import type { Course, HighlightIcon } from "@/features/courses/types"
import { cn } from "@/lib/utils"
import { CmsRichText } from "@/components/shared/cms-rich-text"

const icons: Record<HighlightIcon, LucideIcon> = {
  lab: Monitor,
  specialize: Sparkles,
  project: PencilRuler,
  chart: ChartColumn,
  people: Users,
  research: BookOpen,
  certificate: Award,
}

export function CourseOverview({ id, overview }: { id: string; overview: NonNullable<Course["overview"]> }) {
  const { highlights } = overview

  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <div className={cn("grid items-start gap-7 lg:gap-14", highlights?.length && "lg:grid-cols-2")}>
        <Reveal className={cn(!highlights?.length && "max-w-[760px]")}>
          <h2 id={`${id}-heading`} className={sectionTitle}>
            {overview.title ?? "Program overview"}
          </h2>
          <CmsRichText
            html={overview.bodyHtml}
            fallback={overview.body}
            className="mt-3.5 text-[17px] leading-[1.7] text-ink-2"
          />
        </Reveal>

        {highlights?.length ? (
          <ul className="flex flex-col gap-3.5">
            {highlights.map((item, i) => {
              const Icon = icons[item.icon]
              return (
                <Reveal as="li" key={item.title} index={i}>
                  <div className="flex items-start gap-3.5 rounded-xl border border-line bg-card px-[18px] py-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand text-brand-foreground">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-heading">{item.title}</p>
                      <CmsRichText
                        html={item.descriptionHtml}
                        fallback={item.description}
                        className="mt-0.5 text-[15px] text-muted-foreground"
                      />
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        ) : null}
      </div>
    </AnchorSection>
  )
}
