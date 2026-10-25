import type { CourseType, CurriculumCourse, Tone } from "@/features/courses/types"

/**
 * Theme token behind each tone. Components set it as `--tone` and style with
 * `bg-(--tone)`, `text-(--tone)`, `bg-(color:--tone)/10`, so one class list
 * serves every category. All of these follow light/dark mode.
 */
export const toneVar: Record<Tone, string> = {
  primary: "var(--primary)",
  brand: "var(--brand-ink)",
  warm: "var(--warm)",
  indigo: "var(--indigo)",
  blue: "var(--cat-blue)",
  amber: "var(--cat-amber)",
  purple: "var(--cat-purple)",
  cyan: "var(--cat-cyan)",
  pink: "var(--cat-pink)",
  slate: "var(--cat-slate)",
}

/** Inline style that sets `--tone` for a category. */
export const toneStyle = (tone: Tone) => ({ "--tone": toneVar[tone] }) as React.CSSProperties

export const courseTypes: Record<CourseType, { label: string; tone: Tone }> = {
  core: { label: "CSE core", tone: "primary" },
  science: { label: "Science and math", tone: "amber" },
  general: { label: "General", tone: "slate" },
  elective: { label: "Elective", tone: "brand" },
  project: { label: "Project", tone: "warm" },
}

export const sumCredits = (list: CurriculumCourse[]) => list.reduce((total, course) => total + course.credits, 0)

/** "3 credits", "1 credit", "2 hours", "45 marks". 0 credits reads "Non credit". */
export const formatAmount = (amount: number, unit: string) =>
  amount === 0 && unit === "credits" ? "Non credit" : `${amount} ${amount === 1 ? unit.replace(/s$/, "") : unit}`
