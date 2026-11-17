"use client"

import { useState } from "react"
import { AnimatePresence, m } from "motion/react"

import { FilterPills } from "@/components/shared/filter-pills"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeader } from "@/components/shared/section"
import { courseTypes, formatAmount, sumCredits, toneStyle } from "@/features/courses/tones"
import type { Course, CourseType, CurriculumCourse } from "@/features/courses/types"
import { cn } from "@/lib/utils"
import { programCopy } from "@/features/courses/copy"

const creditPill: Partial<Record<CourseType, string>> = {
  elective: "bg-tint-accent text-brand-ink",
  project: "bg-tint-warm text-warm",
}

type Curriculum = NonNullable<Course["curriculum"]>

/**
 * The courses, a term (e.g. a year) at a time: a picker when there are several terms,
 * then the term's groups side by side (one at a time, with tabs, below `lg`).
 */
export function CourseJourney({ curriculum, copy }: { curriculum: Curriculum; copy?: Course["copy"] }) {
  const labels = programCopy(copy)
  const { terms, unit, legend } = curriculum
  const [term, setTerm] = useState("0")
  const [group, setGroup] = useState(0)
  const current = terms[Number(term)]
  const typeLabel = (type: CourseType) => legend.find((item) => item.type === type)?.label ?? courseTypes[type].label

  const pickTerm = (value: string) => {
    setTerm(value)
    setGroup(0)
  }

  return (
    <>
      <SectionHeader
        title={curriculum.title}
        subtitle={curriculum.subtitle}
        actions={
          terms.length > 1 && (
            <FilterPills
              label={labels.picker_label}
              value={term}
              onChange={pickTerm}
              options={terms.map((t, i) => ({ value: String(i), label: t.label }))}
            />
          )
        }
      />

      <Reveal className="overflow-hidden rounded-[14px] border border-line bg-card">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-surface-2 px-3.5 py-3 sm:px-5 sm:py-3.5">
          <p className="flex items-baseline gap-3">
            <b className="text-[17px] font-semibold text-heading">{current.heading}</b>
            <span className="text-sm text-muted-foreground">
              {formatAmount(sumCredits(current.groups.flatMap((g) => g.courses)), unit, copy)}
            </span>
          </p>
          <ul className="hidden flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground xl:flex">
            {legend.map((item) => (
              <li key={item.type} className="flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="size-2.5 rounded-[3px] bg-(--tone)"
                  style={toneStyle(courseTypes[item.type].tone)}
                />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div
          role="group"
          aria-label={labels.group_label}
          className="flex gap-1 border-b border-line bg-surface p-2 lg:hidden"
        >
          {current.groups.map((g, i) => (
            <button
              key={g.name}
              type="button"
              aria-pressed={i === group}
              onClick={() => setGroup(i)}
              className={cn(
                "h-10 flex-1 rounded-md px-1 text-[13px] leading-tight font-medium transition-colors",
                i === group ? "bg-primary text-primary-foreground" : "text-ink-2 hover:bg-card"
              )}
            >
              {g.tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={term}
            className={cn(
              "grid",
              current.groups.length === 1
                ? "lg:grid-cols-1"
                : current.groups.length === 2
                  ? "lg:grid-cols-2"
                  : "lg:grid-cols-3"
            )}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {current.groups.map((g, i) => (
              <section
                key={g.name}
                aria-label={g.name}
                className={cn(
                  "px-3.5 pt-1 pb-2.5 sm:px-5 sm:pt-2 sm:pb-3 lg:block lg:border-l lg:border-line-soft lg:pt-1.5 lg:first:border-l-0",
                  i === group ? "block" : "hidden"
                )}
              >
                <h3 className="mb-0.5 hidden justify-between border-b border-line pt-3 pb-2.5 text-[15px] font-semibold text-heading lg:flex">
                  <span>{g.name}</span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {formatAmount(sumCredits(g.courses), unit, copy)}
                  </span>
                </h3>
                <ul>
                  {g.courses.map((course) => (
                    <CourseRow
                      key={course.code}
                      course={course}
                      unit={unit}
                      typeLabel={typeLabel(course.type)}
                      copy={copy}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </m.div>
        </AnimatePresence>
      </Reveal>
      {curriculum.note && <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{curriculum.note}</p>}
    </>
  )
}

type CourseRowProps = { course: CurriculumCourse; unit: Curriculum["unit"]; typeLabel: string; copy?: Course["copy"] }

function CourseRow({ course, unit, typeLabel, copy }: CourseRowProps) {
  const type = courseTypes[course.type]
  const lab =
    course.lab === "only" ? programCopy(copy).lab_only : course.lab === "with" ? programCopy(copy).lab_with : null

  return (
    <li className="grid grid-cols-[4px_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-line-soft py-[11px] last:border-b-0">
      <span aria-hidden className="self-stretch rounded bg-(--tone)" style={toneStyle(type.tone)} />
      <span className="flex min-w-0 flex-col">
        <span className="text-[11.5px] font-medium tracking-[0.01em] text-subtle">
          {course.code}
          <span className="sr-only">, {typeLabel}</span>
        </span>
        <span className="mt-px text-[15px] leading-[1.35] font-medium text-heading sm:text-base">{course.title}</span>
        {lab && (
          <span className="mt-[5px] self-start rounded-full bg-tint-accent px-2 py-px text-[11.5px] font-semibold text-brand-ink">
            {lab}
          </span>
        )}
      </span>
      <span
        className={cn(
          "rounded-full px-2.5 py-[5px] text-[13px] font-semibold whitespace-nowrap",
          creditPill[course.type] ?? "bg-surface text-ink-2"
        )}
      >
        {formatAmount(course.credits, unit, copy)}
      </span>
    </li>
  )
}
