// Shapes for the About section pages (/about, /facilities, /gallery). When the
// Laravel endpoints exist, they should return these same shapes so the components
// don't change. Everything here is plain JSON (no icon components), so it can come
// from the API and be passed to client components.

export type ImageRef = { src: string; alt: string; position?: string }

export type PageLink = { label: string; href: string }

/** A photo, or a slot still waiting for one (`placeholder` says what the photo should show). */
export type Media = { image: ImageRef; placeholder?: never } | { placeholder: string; image?: never }

/** Hero of an About section page. */
export type PageIntro = {
  eyebrow: string
  title: string
  summary: string
  /** The first is the main button. */
  actions?: PageLink[]
  image?: ImageRef
  /** Up to 5, shown as a strip under the hero. */
  facts?: { label: string; value: string }[]
}

/** Text next to a photo: the building block of the About and Facilities pages. */
export type Feature = {
  eyebrow: string
  title: string
  paragraphs: string[]
  media: Media
}

/** A line of text, linked when `href` is set (tel:, mailto: or a page). */
export type TextLine = { text: string; href?: string }

// ── /about ──────────────────────────────────────────────────────────────────

export type HighlightIcon = "lab" | "specialize" | "project"

export type ContactIcon = "mail" | "phone" | "pin" | "clock"

/** Sections below the hero are optional: a missing one is left out of the page and its section nav. */
export type AboutPage = {
  intro: PageIntro
  /** Button in the section nav. */
  apply: PageLink
  overview?: Feature & { highlights: { icon: HighlightIcon; title: string; description: string }[] }
  mission?: {
    vision: { label: string; before: string; highlight: string; after: string; note: string }
    mission: { label: string; items: string[] }
  }
  chairman?: {
    eyebrow: string
    photo: Media
    quote: string
    paragraphs: string[]
    name: string
    role: string
  }
  history?: {
    title: string
    subtitle: string
    milestones: { year: string; title: string; body: string; media?: Media }[]
    note?: string
  }
  contact?: {
    title: string
    subtitle: string
    rows: { icon: ContactIcon; label: string; lines: TextLine[] }[]
    directions: PageLink
    map: Media
  }
}

// ── /facilities ─────────────────────────────────────────────────────────────

/** Sections below the hero are optional, as on AboutPage. */
export type FacilitiesPage = {
  intro: PageIntro
  apply: PageLink
  labs?: Feature & { labs: string[]; photos: Media[] }
  classrooms?: Feature & { features: string[] }
  library?: Feature & {
    stats: { value: string; label: string }[]
    hours: { days: string; time: string }[]
    link: PageLink
  }
  transport?: Feature & { routes: string[]; note: { text: string; link: PageLink }; link: PageLink }
  accommodation?: Feature & { features: string[]; note: { text: string; link: PageLink } }
  campus?: { eyebrow: string; title: string; spaces: { title: string; description: string; media: Media }[] }
  comingSoon?: {
    eyebrow: string
    title: string
    subtitle: string
    media: Media
    /** Label on each card. */
    tag: string
    items: { title: string; description: string }[]
  }
}

// ── /gallery ────────────────────────────────────────────────────────────────

/** `cover` defaults to the album's first photo. */
export type GalleryAlbum = { name: string; cover?: ImageRef }

export type GalleryPage = {
  intro: PageIntro
  albums: GalleryAlbum[]
  /** Photos still to come, shown as placeholders at the end of their album. */
  placeholders: { album: string; title: string }[]
  note?: string
}
