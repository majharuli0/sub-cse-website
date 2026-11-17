import { PageHero, type Crumb } from "@/components/shared/page-hero"
import type { Course } from "@/features/courses/types"
import { programCopy } from "@/features/courses/copy"

export const courseBreadcrumbs = (course: Course): Crumb[] => [
  { name: programCopy(course.copy).breadcrumb_home, path: "/" },
  { name: programCopy(course.copy).breadcrumb_parent, path: "/#programs" },
  { name: course.shortTitle, path: `/courses/${course.slug}` },
]

/** Breadcrumb, title, actions and photo, with the key facts strip underneath. */
export function CourseHero({ course }: { course: Course }) {
  return (
    <PageHero
      titleId="course-title"
      crumbs={courseBreadcrumbs(course)}
      eyebrow={course.level}
      title={course.title}
      summary={course.summary}
      actions={course.secondaryAction ? [course.apply, course.secondaryAction] : [course.apply]}
      image={course.image}
      facts={course.facts}
    />
  )
}
