import { Monitor, PencilRuler, Sparkles, type LucideIcon } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { CourseSection } from "@/features/courses/components/course-section"
import type { Course, HighlightIcon } from "@/features/courses/types"

const icons: Record<HighlightIcon, LucideIcon> = { lab: Monitor, specialize: Sparkles, project: PencilRuler }

export function CourseOverview({ id, overview }: { id: string; overview: Course["overview"] }) {
  return (
    <CourseSection id={id} aria-labelledby={`${id}-heading`}>
      <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <h2
            id={`${id}-heading`}
            className="text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]"
          >
            Program overview
          </h2>
          <p className="mt-3.5 text-[17px] leading-[1.7] text-ink-2">{overview.body}</p>
        </Reveal>

        <ul className="flex flex-col gap-3.5">
          {overview.highlights.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <Reveal as="li" key={item.title} index={i}>
                <div className="flex items-start gap-3.5 rounded-xl border border-line bg-card px-[18px] py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand text-brand-foreground">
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
      </div>
    </CourseSection>
  )
}
