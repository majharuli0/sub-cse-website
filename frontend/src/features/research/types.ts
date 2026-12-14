import type { SpecializationIcon, Tone } from "@/features/courses/types"
import type { PublicationCategory } from "@/features/people/types"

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

// ── /research/labs and /research/labs/[slug] ───────────────────────────────
// One record per lab. The super admin creates it and assigns the lab head; the lab head edits every
// field. Counts, filter counts, the SDG mapping and the "managed by" line are worked out from it.

/** Icon keys a lab head picks from (see features/research/lab-icons.ts). */
export type LabIcon =
  | "shield"
  | "brain"
  | "chart"
  | "chip"
  | "code"
  | "radar"
  | "blocks"
  | "lock"
  | "image"
  | "scan"
  | "text"
  | "eye"
  | "dna"
  | "trend"
  | "scatter"
  | "robot"
  | "wind"
  | "layers"
  | "phone"
  | "calendar"
  | "check"
  | "database"
  | "monitor"
  | "book"

/** UN Sustainable Development Goal number, 1 to 17. */
export type SdgNumber = number

export type LabTopic = { title: string; text: string; icon: LabIcon }

/** A student researcher, or (with `now`) a previous one, kept on the page after they leave. */
export type LabStudent = { name: string; meta: string; now?: string }

export type LabProject = {
  /** "Ongoing", "Published", "Completed", or anything else (shown in the warm color). */
  status: string
  title: string
  summary: string
  team: string
  link?: PageLink
  sdgs: SdgNumber[]
}

/** Bracketed text ("[Paper title]") marks a placeholder: shown, but not counted. */
export type LabPaper = {
  title: string
  /** The IEEE reference as entered in the CMS; the card shows it in place of title and cite. */
  reference?: string
  /** Journal, Conference, Book chapter or Others: the group the paper is listed under. */
  type?: PublicationCategory
  /** Authors, venue and year. */
  cite: string
  /** Quartile and index, e.g. "Q1 · Scopus". */
  category: string
  link?: string
  sdgs: SdgNumber[]
}

export type LabResource = {
  type: "Dataset" | "Code" | "Equipment" | "Guide"
  icon: LabIcon
  title: string
  text: string
  action: PageLink
}

export type ResearchLab = {
  /** Lab page: /research/labs/[slug]. */
  slug: string
  name: string
  /** One line, on the card and under the title. */
  summary: string
  /** Theme filter keys (LabsPage.themes) the lab shows under. */
  themes: string[]
  icon: LabIcon
  tone: Tone
  /** Cover photo; the icon emblem on the lab's color shows until there is one. */
  cover?: ImageRef
  /** The lab head's open or closed switch. */
  recruiting: boolean
  established: string
  room: string
  email: string
  hours: string
  /** Last updated, as shown. */
  updated: string
  overview: string
  mission: string
  vision: string
  approach: string
  /** Faculty member ids (FacultyMember.id): the head, then the other faculty. */
  head: number
  headInterests: string
  faculty: number[]
  students: LabStudent[]
  alumni: LabStudent[]
  areas: LabTopic[]
  projects: LabProject[]
  papers: LabPaper[]
  resources: LabResource[]
  /** Google Scholar or similar, under the publications. */
  scholar?: string
}

export type LabsPage = {
  intro: ResearchIntro & { search: string }
  /** Theme filter chips, in order ("all" first). */
  themes: { key: string; label: string }[]
  labs: ResearchLab[]
  join: { title: string; text: string; steps: { title: string; text: string }[] }
  journal: { label: string; title: string; text: string; link: PageLink }
  projects: { label: string; title: string; text: string; link: PageLink }
  cta: ResearchCta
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
