import type { SpecializationIcon, Tone } from "@/features/courses/types"

// Shapes for the Research section pages (/research, /research/[slug], /research/projects). When the
// Laravel endpoints exist, they should return these same shapes so the components don't change.
// Everything here is plain JSON, so it can come from the API and be passed to client components.

export type ImageRef = { src: string; alt: string; position?: string }

export type PageLink = { label: string; href: string }

/** Hero of a Research page (the dark panel shared with the People and Updates pages). */
export type ResearchIntro = {
  eyebrow: string
  title: string
  summary: string
  image?: Omit<ImageRef, "alt">
}

/** Replaces the admission band's title and subtitle. */
export type ResearchCta = { title: string; subtitle: string }

/** A paper, as listed on its area's page. Bracketed text ("[Paper title]") marks a placeholder. */
export type Paper = { title: string; authors: string }

/** A research area: a card on /research and a page of its own. */
export type ResearchArea = {
  /** Area page: /research/[slug]. Projects point to it too. */
  slug: string
  name: string
  /** Shorter name for project badges and the project filter (defaults to `name`). */
  shortName?: string
  summary: string
  topics: string[]
  icon: SpecializationIcon
  tone: Tone
  /** Faculty members who work in the area, by their id on the faculty list (FacultyMember.id). */
  faculty: number[]
  papers: Paper[]
}

// ── /research ───────────────────────────────────────────────────────────────

export type ResearchAreasPage = {
  intro: ResearchIntro
  /** Display order. */
  areas: ResearchArea[]
  /** The card after the areas. */
  journal: { label: string; title: string; text: string; link: PageLink }
  cta: ResearchCta
}

// ── /research/projects ──────────────────────────────────────────────────────

/** A link under a project (paper, code, demo). `href` is null until there is one. */
export type ProjectLink = { label: string; href: string | null }

export type StudentProject = {
  id: string
  /** A project type key (ProjectsPage.types). */
  type: string
  /** A research area slug. */
  area: string
  year: string
  title: string
  summary: string
  team: string
  supervisor: string
  /** Conference, fair or contest where it was shown. */
  presentedAt?: string
  links?: ProjectLink[]
  /** Shown beside the text from `lg`, above it on smaller screens. */
  image?: ImageRef
}

export type ProjectsPage = {
  intro: ResearchIntro
  /** Type filter options, in order. Contest and paper projects get the warm badge. */
  types: { key: string; label: string; highlight?: boolean }[]
  /** Newest first. */
  projects: StudentProject[]
  /** The box under the list, asking students to send their projects. */
  submit: { title: string; text: string; link: PageLink }
  cta: ResearchCta
}
