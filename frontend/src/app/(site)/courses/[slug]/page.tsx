import { Fragment } from "react"
import { notFound } from "next/navigation"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { SectionHeader } from "@/components/shared/section"
import { CourseAdmission } from "@/features/courses/components/course-admission"
import { courseBreadcrumbs, CourseHero } from "@/features/courses/components/course-hero"
import { CourseJourney } from "@/features/courses/components/course-journey"
import { CourseMap } from "@/features/courses/components/course-map"
import { CourseOverview } from "@/features/courses/components/course-overview"
import { CourseSection } from "@/features/courses/components/course-section"
import { CreditSplit } from "@/features/courses/components/credit-split"
import { OtherPrograms } from "@/features/courses/components/other-programs"
import { SectionNav } from "@/features/courses/components/section-nav"
import { Specializations } from "@/features/courses/components/specializations"
import { courses, getCourse } from "@/features/courses/data"
import type { Course, CourseSectionId } from "@/features/courses/types"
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
  const content: Record<CourseSectionId, React.ReactNode> = {
    overview: overview && <CourseOverview id="overview" overview={overview} />,
    curriculum: credits && <CreditSplit id="curriculum" credits={credits} />,
    courses: (curriculum || courseMap) && (
      <CourseSection id="courses">
        {curriculum && <CourseJourney curriculum={curriculum} />}
        {courseMap && <CourseMap title={course.shortTitle} map={courseMap} className={cn(curriculum && "mt-12")} />}
      </CourseSection>
    ),
    electives: electives && (
      <CourseSection id="electives">
        <SectionHeader title={electives.title} subtitle={electives.subtitle} />
        <Specializations electives={electives} />
      </CourseSection>
    ),
    requirements: admission && <CourseAdmission id="requirements" admission={admission} />,
  }

  return (Object.keys(defaultLabels) as CourseSectionId[])
    .filter((id) => content[id])
    .map((id) => ({ id, label: course.sectionLabels?.[id] ?? defaultLabels[id], content: content[id] }))
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }))
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">) {
  const course = getCourse((await params).slug)
  if (!course) return buildMetadata({ title: "Program not found", noIndex: true })

  return buildMetadata({
    title: course.title,
    description: course.summary,
    path: `/courses/${course.slug}`,
    image: course.image.src,
  })
}

export default async function CourseDetailsPage({ params }: PageProps<"/courses/[slug]">) {
  const course = getCourse((await params).slug)
  if (!course) notFound()
  const sections = pageSections(course)

  return (
    <>
      <JsonLd data={[programJsonLd(course), breadcrumbJsonLd(courseBreadcrumbs(course))]} />
      <CourseHero course={course} />
      {sections.length > 0 && (
        <SectionNav sections={sections.map(({ id, label }) => ({ id, label }))} apply={course.apply} />
      )}

      {sections.map((section) => (
        <Fragment key={section.id}>{section.content}</Fragment>
      ))}
      <OtherPrograms id="more" slug={course.slug} />

      <AdmissionCta className="mt-16 sm:mt-24" copy={course.cta} primary={course.apply} />
    </>
  )
}
