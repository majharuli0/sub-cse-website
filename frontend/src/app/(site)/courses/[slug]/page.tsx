import { Fragment } from "react"
import { notFound } from "next/navigation"
import { getCachedCourseDetails, getCachedProgramCards } from "@/api/cached"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { CourseAdmission } from "@/features/courses/components/course-admission"
import { courseBreadcrumbs, CourseHero } from "@/features/courses/components/course-hero"
import { CourseJourney } from "@/features/courses/components/course-journey"
import { CourseMap } from "@/features/courses/components/course-map"
import { CourseOverview } from "@/features/courses/components/course-overview"
import { CreditSplit } from "@/features/courses/components/credit-split"
import { OtherPrograms } from "@/features/courses/components/other-programs"
import { SectionNav } from "@/components/shared/section-nav"
import { Specializations } from "@/features/courses/components/specializations"
import { courses } from "@/features/courses/data"
import type { Course, CourseSectionId, CourseBlockId } from "@/features/courses/types"
import { programCopy } from "@/features/courses/copy"
import { breadcrumbJsonLd, programJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"
import { cn } from "@/lib/utils"

const defaultLabels: Record<CourseSectionId, string> = {
  overview: "Overview",
  curriculum: "Curriculum",
  courses: "Courses",
  electives: "Electives",
  requirements: "Admission",
}

/** The page's sections in order. A section, and its section nav link, only appears when the program has its data. */
function pageSections(course: Course) {
  const { overview, credits, curriculum, courseMap, electives, admission } = course
  const copy = programCopy(course.copy)
  const content: Record<CourseBlockId, React.ReactNode> = {
    overview: overview && <CourseOverview id="overview" overview={overview} />,
    curriculum: credits && <CreditSplit id="curriculum" credits={credits} copy={course.copy} />,
    courses: (curriculum || (!course.managed && courseMap)) && (
      <AnchorSection id="courses">
        {curriculum && <CourseJourney curriculum={curriculum} copy={course.copy} />}
        {!course.managed && courseMap && (
          <CourseMap
            title={course.shortTitle}
            map={courseMap}
            className={cn(curriculum && "mt-12")}
            copy={course.copy}
          />
        )}
      </AnchorSection>
    ),
    electives: electives && (
      <AnchorSection id="electives">
        <SectionHeader title={electives.title} subtitle={electives.subtitle} />
        <Specializations electives={electives} copy={course.copy} />
      </AnchorSection>
    ),
    requirements: admission && <CourseAdmission id="requirements" admission={admission} copy={course.copy} />,
    map: course.managed && courseMap && (
      <AnchorSection id="map">
        <CourseMap title={course.shortTitle} map={courseMap} copy={course.copy} />
      </AnchorSection>
    ),
    more: (!course.managed || course.otherPrograms) && (
      <OtherPrograms id="more" slug={course.slug} content={course.otherPrograms} />
    ),
    cta: (!course.managed || course.cta) && (
      <AdmissionCta
        className="mt-16 sm:mt-24"
        copy={course.cta}
        primary={course.apply}
        actions={course.managed ? (course.cta?.actions ?? []) : undefined}
      />
    ),
  }

  const order: CourseBlockId[] = course.sectionOrder ?? [
    ...(Object.keys(defaultLabels) as CourseSectionId[]),
    "map",
    "more",
    "cta",
  ]
  return order
    .filter((id) => content[id])
    .map((id) => ({
      id,
      label: course.sectionLabels?.[id as CourseSectionId] ?? copy[`nav_${id}` as keyof typeof copy] ?? id,
      content: content[id],
    }))
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }))
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">) {
  const course = await getCachedCourseDetails((await params).slug)
  if (!course) return buildMetadata({ title: "Program not found", noIndex: true })

  return buildMetadata({
    title: course.title,
    description: course.summary,
    path: `/courses/${course.slug}`,
    image: course.image.src,
  })
}

export default async function CourseDetailsPage({ params }: PageProps<"/courses/[slug]">) {
  const course = await getCachedCourseDetails((await params).slug)
  if (!course) notFound()
  const sections = pageSections(
    course.managed
      ? course
      : {
          ...course,
          otherPrograms: {
            title: programCopy(course.copy).more_title,
            subtitle: programCopy(course.copy).more_subtitle,
            programs: await getCachedProgramCards(),
          },
        }
  )

  return (
    <>
      <JsonLd data={[programJsonLd(course), breadcrumbJsonLd(courseBreadcrumbs(course))]} />
      {course.heroVisible === false ? <h1 className="sr-only">{course.title}</h1> : <CourseHero course={course} />}
      {sections.some(({ id }) => id !== "more" && id !== "cta") && (
        <SectionNav
          sections={sections.filter(({ id }) => id !== "more" && id !== "cta").map(({ id, label }) => ({ id, label }))}
          apply={course.apply}
        />
      )}

      {sections.map((section) => (
        <Fragment key={section.id}>{section.content}</Fragment>
      ))}
    </>
  )
}
