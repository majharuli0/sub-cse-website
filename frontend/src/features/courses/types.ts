// Shapes for a program page (/courses/[slug]). When the Laravel endpoint exists,
// GET /courses/{slug} should return this same shape so the components don't change.
// Everything here is plain JSON (no icon components), so it can come from the API
// and be passed to client components.

export type ImageRef = { src: string; alt: string; position?: string }

/** Theme color for a category marker. Mapped to a token in `features/courses/tones.ts`. */
export type Tone = "primary" | "brand" | "warm" | "indigo" | "blue" | "amber" | "purple" | "cyan" | "pink" | "slate"

export type CourseType = "core" | "science" | "general" | "elective" | "project"

export type CurriculumCourse = {
  code: string
  title: string
  /** 0 means non credit. Theory + lab courses already include the lab credit. */
  credits: number
  type: CourseType
  /** "with": theory course with a lab. "only": the course is a lab. */
  lab?: "with" | "only"
}

export type StudyYear = {
  theme: string
  /** Three semesters per year, in order. */
  semesters: CurriculumCourse[][]
}

export type CreditShare = { label: string; credits: number; tone: Tone }

export type HighlightIcon = "lab" | "specialize" | "project"

export type SpecializationIcon = "ml" | "data" | "security" | "software" | "network" | "iot" | "games" | "vr"

export type Specialization = {
  key: string
  name: string
  description: string
  icon: SpecializationIcon
  tone: Tone
  courses: { code: string; title: string }[]
}

export type Course = {
  slug: string
  title: string
  /** Breadcrumb and short references, e.g. "B.Sc. in CSE". */
  shortTitle: string
  level: string
  summary: string
  image: ImageRef
  applyUrl: string
  syllabusUrl: string
  facts: { label: string; value: string }[]
  overview: {
    body: string
    highlights: { icon: HighlightIcon; title: string; description: string }[]
  }
  credits: { title: string; subtitle: string; note: string; split: CreditShare[] }
  years: StudyYear[]
  courseMap: { image: ImageRef & { width: number; height: number }; pdf: string; description: string }
  specializations: { subtitle: string; startNote: string; areas: Specialization[] }
  admission: {
    subtitle: string
    requirements: { title: string; body: string }[]
    contact: { note: string; email: string; phone: { label: string; href: string } }
  }
}
