"use client"

import { useState } from "react"
import { AnimatePresence, m } from "motion/react"

import { FilterPills } from "@/components/shared/filter-pills"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeader } from "@/components/shared/section"
import { courseTypes, sumCredits, toneStyle } from "@/features/courses/tones"
import type { CourseType, CurriculumCourse, StudyYear } from "@/features/courses/types"
import { cn } from "@/lib/utils"

const creditPill: Partial<Record<CourseType, string>> = {
  elective: "bg-tint-accent text-brand-ink",
  project: "bg-tint-warm text-warm",
}

/** Year picker + the three semesters of that year (one at a time, with tabs, below `lg`). */
export function CourseJourney({ years }: { years: StudyYear[] }) {
  const [year, setYear] = useState("1")
  const [semester, setSemester] = useState(0)
  const index = Number(year) - 1
  const current = years[index]
  const firstSemester = index * 3 + 1

  const pickYear = (value: string) => {
    setYear(value)
    setSemester(0)
  }

  return (
    <>
      <SectionHeader
        title={`Your ${years.length} year journey`}
        subtitle="Pick a year to see the courses in each semester."
        actions={
          <FilterPills
            label="Choose a year"
            value={year}
            onChange={pickYear}
            options={years.map((_, i) => ({ value: String(i + 1), label: `Year ${i + 1}` }))}
          />
        }
      />

      <Reveal className="overflow-hidden rounded-[14px] border border-line bg-card">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-surface-2 px-3.5 py-3 sm:px-5 sm:py-3.5">
          <p className="flex items-baseline gap-3">
            <b className="text-[17px] font-semibold text-heading">
              Year {year}: {current.theme}
            </b>
            <span className="text-sm text-muted-foreground">{sumCredits(current.semesters.flat())} credits</span>
          </p>
          <ul className="hidden flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground xl:flex">
            {Object.values(courseTypes).map((type) => (
              <li key={type.label} className="flex items-center gap-1.5">
                <span aria-hidden className="size-2.5 rounded-[3px] bg-(--tone)" style={toneStyle(type.tone)} />
                {type.label}
              </li>
            ))}
          </ul>
        </div>

        <div
          role="group"
          aria-label="Choose a semester"
          className="flex gap-1 border-b border-line bg-surface p-2 lg:hidden"
        >
          {current.semesters.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === semester}
              onClick={() => setSemester(i)}
              className={cn(
                "h-10 flex-1 rounded-md text-[13px] font-medium transition-colors",
                i === semester ? "bg-primary text-primary-foreground" : "text-ink-2 hover:bg-card"
              )}
            >
              Semester {firstSemester + i}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={year}
            className="grid lg:grid-cols-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {current.semesters.map((courses, i) => (
              <section
                key={i}
                aria-label={`Semester ${firstSemester + i}`}
                className={cn(
                  "px-3.5 pt-1 pb-2.5 sm:px-5 sm:pt-2 sm:pb-3 lg:block lg:border-l lg:border-line-soft lg:pt-1.5 lg:first:border-l-0",
                  i === semester ? "block" : "hidden"
                )}
              >
                <h3 className="mb-0.5 hidden justify-between border-b border-line pt-3 pb-2.5 text-[15px] font-semibold text-heading lg:flex">
                  <span>Semester {firstSemester + i}</span>
                  <span className="text-sm font-medium text-muted-foreground">{sumCredits(courses)} credits</span>
                </h3>
                <ul>
                  {courses.map((course) => (
                    <CourseRow key={course.code} course={course} />
                  ))}
                </ul>
              </section>
            ))}
          </m.div>
        </AnimatePresence>
      </Reveal>
    </>
  )
}

function CourseRow({ course }: { course: CurriculumCourse }) {
  const type = courseTypes[course.type]
  const lab = course.lab === "only" ? "Lab course" : course.lab === "with" ? "With lab" : null

  return (
    <li className="grid grid-cols-[4px_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-line-soft py-[11px] last:border-b-0">
      <span aria-hidden className="self-stretch rounded bg-(--tone)" style={toneStyle(type.tone)} />
      <span className="flex min-w-0 flex-col">
        <span className="text-[11.5px] font-medium tracking-[0.01em] text-subtle">
          {course.code}
          <span className="sr-only">, {type.label}</span>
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
        {course.credits === 0 ? "Non credit" : `${course.credits} ${course.credits === 1 ? "credit" : "credits"}`}
      </span>
    </li>
  )
}
