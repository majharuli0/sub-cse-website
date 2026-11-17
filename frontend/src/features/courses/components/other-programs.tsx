import Image from "next/image"

import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { SmartLink } from "@/components/shared/smart-link"
import { programLevelLabel, programs } from "@/features/home/data/programs"
import type { Course } from "@/features/courses/types"

/** Cards for the department's other programs (the same cards as on the home page). */
export function OtherPrograms({ id, slug, content }: { id: string; slug: string; content?: Course["otherPrograms"] }) {
  const others = (content?.programs ?? programs).filter((program) => program.href !== `/courses/${slug}`)
  if (!others.length) return null

  return (
    <AnchorSection id={id}>
      <SectionHeader
        title={content?.title ?? "Explore other programs"}
        subtitle={content?.subtitle ?? "Compare degrees and courses from the CSE department."}
      />
      <ul className="grid gap-5 lg:grid-cols-3">
        {others.map((program, i) => (
          <Reveal as="li" key={program.href} index={i}>
            <SmartLink
              href={program.href}
              className="group grid h-full grid-cols-[96px_minmax(0,1fr)] overflow-hidden rounded-xl border border-line bg-card transition-shadow duration-300 ease-soft hover:shadow-card sm:grid-cols-[150px_minmax(0,1fr)] lg:flex lg:flex-col"
            >
              <span className="relative block min-h-[120px] lg:h-[170px]">
                <Image
                  src={program.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 861px) 33vw, 150px"
                  className="object-cover"
                  style={{ objectPosition: program.image.position }}
                />
              </span>
              <span className="flex flex-col items-start gap-2 px-3.5 py-3 sm:px-5 sm:pt-[18px] sm:pb-5">
                <span className="rounded-full bg-tint-accent px-3 py-1 text-[13px] font-semibold text-brand-ink">
                  {program.levelLabel ?? programLevelLabel[program.level]}
                </span>
                <span className="text-base leading-[1.3] font-semibold text-heading underline-offset-4 group-hover:underline sm:text-lg">
                  {program.title}
                </span>
                <span className="text-sm text-muted-foreground">{program.meta}</span>
              </span>
            </SmartLink>
          </Reveal>
        ))}
      </ul>
    </AnchorSection>
  )
}
