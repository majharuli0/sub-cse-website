import type { Course, CourseType, CurriculumCourse, CurriculumTerm } from "@/features/courses/types"

export const course = (
  code: string,
  title: string,
  credits: number,
  type: CourseType,
  lab?: CurriculumCourse["lab"]
): CurriculumCourse => ({ code, title, credits, type, ...(lab && { lab }) })

export const elective = (n: number, title = "Choose from a specialization") =>
  course(`Elective ${n}`, title, 3, "elective")

/** Degree years from a flat list of semesters (three per year), e.g. "Year 1: Foundations". */
export const years = (semesters: CurriculumCourse[][], themes: string[]): CurriculumTerm[] =>
  themes.map((theme, y) => ({
    label: `Year ${y + 1}`,
    heading: `Year ${y + 1}: ${theme}`,
    groups: [0, 1, 2].map((k) => {
      const name = `Semester ${y * 3 + k + 1}`
      return { name, tab: name, courses: semesters[y * 3 + k] }
    }),
  }))

export const applyNow = { label: "Apply now", href: "http://119.148.8.225:8070/Default.aspx" }

/** Admission rules and contact shared by the undergraduate degrees. */
export const degreeAdmission: NonNullable<Course["admission"]> = {
  title: "Admission requirements",
  subtitle: "Admission is open year round for two intakes: Spring (January to June) and Fall (July to December).",
  requirements: [
    { title: "National curriculum", body: "Minimum GPA 2.50 in both SSC and HSC, or equivalent." },
    {
      title: "English medium",
      body: "At least 5 subjects at O level and 2 at A level. Four of these seven need a B grade (GPA 4.0) and the other three a C grade (GPA 3.5).",
    },
  ],
  contact: {
    title: "Questions?",
    body: "The admission office is also open on Fridays and Saturdays.",
    links: [
      { label: "cse@sub.edu.bd", href: "mailto:cse@sub.edu.bd" },
      { label: "09606782338, ext. 212", href: "tel:09606782338" },
    ],
  },
}
