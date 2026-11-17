// View models for a program page (/courses/[slug]); the API adapter maps Laravel responses here.
// Everything here is plain JSON (no icon components), so it can come from the API
// and be passed to client components.

export type ImageRef = { src: string; alt: string; position?: string }

/** Theme color for a category marker. Mapped to a token in `features/courses/tones.ts`. */
export type Tone = "primary" | "brand" | "warm" | "indigo" | "blue" | "amber" | "purple" | "cyan" | "pink" | "slate"

export type CourseType = "core" | "science" | "general" | "elective" | "project"

export type CurriculumCourse = {
  code: string
  title: string
  /** In the curriculum's unit. 0 means non credit. Theory + lab courses already include the lab credit. */
  credits: number
  type: CourseType
  /** "with": theory course with a lab. "only": the course is a lab. */
  lab?: "with" | "only"
}

/** One column of the curriculum: a semester, or a group like "Core courses" or "Classes 1 to 5". */
export type CourseGroup = {
  name: string
  /** Label on the group's tab on small screens. */
  tab: string
  courses: CurriculumCourse[]
}

/** A switchable view of the curriculum, e.g. "Year 1". Up to three groups each. */
export type CurriculumTerm = { label: string; heading: string; groups: CourseGroup[] }

export type CreditShare = { label: string; credits: number; tone: Tone }

export type HighlightIcon = "lab" | "specialize" | "project" | "chart" | "people" | "research" | "certificate"

export type SpecializationIcon =
  "ml" | "data" | "security" | "software" | "network" | "iot" | "games" | "vr" | "business"

export type Specialization = {
  key: string
  name: string
  description: string
  descriptionHtml?: string
  icon: SpecializationIcon
  tone: Tone
  courses: { code: string; title: string }[]
}

export type CourseLink = { label: string; href: string }

export type CourseSectionId = "overview" | "curriculum" | "courses" | "electives" | "requirements"
export type CourseBlockId = CourseSectionId | "map" | "more" | "cta"

/**
 * A program page. The hero fields are required; every section below them is
 * optional and only rendered (and linked from the section nav) when present.
 */
export type Course = {
  managed?: boolean
  heroVisible?: boolean
  copy?: Partial<import("./copy").ProgramCopy>
  sectionOrder?: CourseBlockId[]
  otherPrograms?: { title: string; subtitle: string; programs: import("@/features/home/types").Program[] }
  slug: string
  title: string
  /** Breadcrumb and short references, e.g. "B.Sc. in CSE". */
  shortTitle: string
  level: string
  summary: string
  image: ImageRef
  /** Main action in the hero, section nav and closing band ("Apply now", "Register now"). */
  apply: CourseLink
  /** Second hero button, e.g. "Download syllabus". */
  secondaryAction?: CourseLink
  /** Up to 5, shown as a strip under the hero. */
  facts: { label: string; value: string }[]
  /** Section nav labels that differ from the defaults (Overview, Curriculum, Courses, Electives, Admission). */
  sectionLabels?: Partial<Record<CourseSectionId, string>>
  overview?: {
    /** Defaults to "Program overview". */
    title?: string
    body: string
    bodyHtml?: string
    highlights?: { icon: HighlightIcon; title: string; description: string; descriptionHtml?: string }[]
  }
  /** Bar chart of how the credits (or marks) are split. */
  credits?: { title: string; subtitle: string; note: string; unit: "credits" | "marks"; split: CreditShare[] }
  curriculum?: {
    title: string
    subtitle: string
    unit: "credits" | "hours"
    note?: string
    /** Course types in this program and what to call them. */
    legend: { type: CourseType; label: string }[]
    /** A year picker is shown when there is more than one. */
    terms: CurriculumTerm[]
  }
  courseMap?: { image: ImageRef & { width: number; height: number }; pdf?: string; description: string }
  /** Elective areas to pick from, or a plain list of options (e.g. capstone topics). */
  electives?: { title: string; subtitle: string; note?: string } & (
    { areas: Specialization[]; options?: never } | { options: { code: string; title: string }[]; areas?: never }
  )
  admission?: {
    title: string
    subtitle: string
    requirements: { title: string; body: string; bodyHtml?: string }[]
    contact?: { title: string; body: string; links: CourseLink[] }
    fees?: { title: string; amount: number; currency: string }[]
  }
  /** Closing band. Defaults to the site-wide admission call to action. */
  cta?: { title: string; subtitle: string; actions?: CourseLink[] }
}
