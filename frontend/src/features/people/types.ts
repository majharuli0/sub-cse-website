// Shapes for the People section pages (/faculty for now; staff and alumni to follow). When the
// Laravel endpoints exist, they should return these same shapes so the components don't change.
// Everything here is plain JSON, so it can come from the API and be passed to client components.

export type ImageRef = { src: string; alt: string; position?: string }

/** Hero of a People page (a dark panel with a faded photo). */
export type PeopleIntro = {
  eyebrow: string
  title: string
  summary: string
  image?: Omit<ImageRef, "alt">
}

/**
 * A role group, one option of the role filter. `key` is what members point to.
 * `title` is the badge on a member's profile (defaults to `label`).
 */
export type FacultyGroup = { key: string; label: string; title?: string }

export type FacultyMember = {
  /**
   * Id of the profile on sub.ac.bd (see facultyProfileUrl): the research and lab pages refer to
   * members by it. Members added in the CMS without one get a large id of their own.
   */
  id: number
  /** The member's profile on the university website, when known (search engines' sameAs). */
  profileUrl?: string
  name: string
  /** Profile page: /faculty/[slug]. */
  slug: string
  /** Shown in place of a photo. */
  initials: string
  /** A FacultyGroup key. */
  group: string
  role: string
  /** Research field, or degree and institution. */
  tag: string
  /** Portrait, 4:5. Initials show until there is one. */
  photo?: ImageRef
}

// ── /faculty ────────────────────────────────────────────────────────────────

export type FacultyPage = {
  intro: PeopleIntro
  /** Role filter options, in order. Groups with no members are left out of the filter. */
  groups: FacultyGroup[]
  /** Display order. */
  members: FacultyMember[]
  /** Replaces the admission band's title and subtitle. */
  cta?: { title: string; subtitle: string }
}

// ── /faculty/[slug] ─────────────────────────────────────────────────────────

/**
 * A member's profile details. Every field is optional: a section with nothing to show is left out,
 * and so is a tab with no sections.
 */
export type FacultyDetails = {
  email?: string
  /** Short bio (About tab). */
  bio?: string
  /** Where the member works now, for faculty based elsewhere (About tab). */
  position?: string
  experience?: string[]
  /** Degrees, most recent first. */
  education?: string[]
  /** Research areas, shown as tags under the name and on the Research tab. */
  research?: string[]
  /** A paragraph on the Research tab. */
  interests?: string
  publications?: Publication[]
  office?: string
  phone?: string
  officeHours?: string
  /** Professional links (website, LinkedIn, Google Scholar…), in the CMS's order (Contact tab). */
  links?: ProfileLink[]
}

/** `type` is the CMS's link type ("website", "linkedin", "google_scholar"…); it picks the icon. */
export type ProfileLink = { type: string; label: string; url: string }

export type FacultyProfile = FacultyMember & FacultyDetails

export type FacultyProfilePage = {
  /** Contact tab address (the department's). */
  address: string
}

// ── /staff ──────────────────────────────────────────────────────────────────

/** A filter option: a team (staff) or a country (alumni). `value` is what people point to. */
export type FilterOption = { value: string; label: string }

/** The dark band at the bottom of a People page. Without `actions` it keeps the admission buttons. */
export type PeopleCta = {
  title: string
  subtitle: string
  /** The first is the main button. */
  actions?: { label: string; href: string }[]
}

export type StaffMember = {
  /** Stable key (the Laravel id once it exists). */
  id: string
  name: string
  /** Shown in place of a photo; a person icon when empty. */
  initials?: string
  /** A FilterOption value. */
  team: string
  role: string
  /** Shown as a tag on the card (the team's name). */
  tag: string
  photo?: ImageRef
}

export type StaffPage = {
  intro: PeopleIntro
  teams: FilterOption[]
  members: StaffMember[]
  cta?: PeopleCta
}

// ── /alumni ─────────────────────────────────────────────────────────────────

export type Alumnus = {
  /** Stable key; the home page's carousel picks alumni by it. */
  id: string
  name: string
  initials: string
  role: string
  company: string
  /** Country; a FilterOption value. */
  location: string
  /** e.g. "2nd" (shown as "2nd batch"); empty when unknown. */
  batch: string
  /** Employer logo, dark on light (sits on a white plate). */
  logo?: string
}

export type AlumniPage = {
  intro: PeopleIntro
  countries: FilterOption[]
  /** Display order. */
  alumni: Alumnus[]
  cta?: PeopleCta
}

/** The groups a profile lists publications under, in this order. */
export const publicationCategories = [
  { key: "journal", label: "Journal" },
  { key: "conference", label: "Conference" },
  { key: "book_chapter", label: "Book/Book Chapters" },
  { key: "others", label: "Others" },
] as const

export type PublicationCategory = (typeof publicationCategories)[number]["key"]

/**
 * The group for a CMS publication type. Matches the backend's PublicationReference::category, so
 * older free-text types ("Journal", "Proceedings"…) are sorted the same before and after its migration.
 */
export function publicationCategoryOf(type: string | null | undefined): PublicationCategory {
  const value = (type ?? "").trim().toLowerCase()
  const exact = publicationCategories.find((category) => category.key === value)
  if (exact) return exact.key
  if (/journal|article/.test(value)) return "journal"
  if (/conference|proceeding|symposium|workshop/.test(value)) return "conference"
  if (/book|chapter/.test(value)) return "book_chapter"
  return "others"
}

/**
 * One paper. `reference` is the IEEE reference the faculty member entered; older records are
 * cited from the parts instead: Authors, "Title," Journal, vol. Volume, Year, doi: DOI.
 */
export type Publication = {
  title: string
  reference?: string
  category?: PublicationCategory
  authors?: string[]
  journal?: string
  volume?: string
  year?: number
  doi?: string
  /** The publisher's page, when there is no DOI. */
  url?: string
}
