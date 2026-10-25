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
import { SectionNav } from "@/features/courses/components/section-nav"
import { Specializations } from "@/features/courses/components/specializations"
import { courses, getCourse } from "@/features/courses/data"
import { breadcrumbJsonLd, programJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

const sections = [
  { id: "overview", label: "Overview" },
  { id: "curriculum", label: "Curriculum" },
  { id: "courses", label: "Courses" },
  { id: "electives", label: "Electives" },
  { id: "requirements", label: "Admission" },
]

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

  return (
    <>
      <JsonLd data={[programJsonLd(course), breadcrumbJsonLd(courseBreadcrumbs(course))]} />
      <CourseHero course={course} />
      <SectionNav sections={sections} applyUrl={course.applyUrl} />

      <CourseOverview id="overview" overview={course.overview} />
      <CreditSplit id="curriculum" credits={course.credits} />
      <CourseSection id="courses">
        <CourseJourney years={course.years} />
        <CourseMap title={course.shortTitle} map={course.courseMap} />
      </CourseSection>
      <CourseSection id="electives">
        <SectionHeader title="Choose your specialization" subtitle={course.specializations.subtitle} />
        <Specializations specializations={course.specializations} />
      </CourseSection>
      <CourseAdmission id="requirements" admission={course.admission} />

      <AdmissionCta className="mt-16 sm:mt-24" />
    </>
  )
}
