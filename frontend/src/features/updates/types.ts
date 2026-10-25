// Shapes for the Updates section pages (/news, /news/[slug], /events, /notices) and the home page's
// "News and events" section, which reads the same lists. When the Laravel endpoints exist, they should
// return these same shapes so the components don't change. Everything here is plain JSON, so it can
// come from the API and be passed to client components.

export type ImageRef = { src: string; alt: string; position?: string }

export type PageLink = { label: string; href: string }

/** A day as an ISO date ("2026-10-14"), or null while it isn't known yet (shown as "[Date]"). */
export type IsoDate = string | null

/** Hero of an Updates page (the dark panel shared with the People pages). */
export type UpdatesIntro = {
  eyebrow: string
  title: string
  summary: string
  image?: Omit<ImageRef, "alt">
}

/** One option of a page's filter. `key` is what items point to. */
export type FilterOption = { key: string; label: string }

/** Replaces the admission band's title, subtitle and (optionally) its first button. */
export type UpdatesCta = { title: string; subtitle: string; primary?: PageLink }

/** Color of a category badge, from the theme's tints. */
export type BadgeTone = "primary" | "accent" | "warm"

// ── /news ───────────────────────────────────────────────────────────────────

export type NewsCategory = FilterOption & {
  /** Badge on a story (defaults to `label`), e.g. "Achievement" for the "Achievements" filter. */
  badge?: string
  tone: BadgeTone
}

/** A story in the list (cards, the home page). */
export type NewsStory = {
  /** Story page: /news/[slug]. */
  slug: string
  /** A NewsCategory key. */
  category: string
  date: IsoDate
  title: string
  /** One or two lines; also the story page's lead. */
  excerpt: string
  /** 16:9 or wider. A "Photo needed" slot shows until there is one. */
  image?: ImageRef
  /** The story as first published on sub.ac.bd. Stories without one are still placeholders. */
  source?: string
}

/** A story's page content. Every field is optional; the page's placeholders fill what's missing. */
export type NewsStoryDetails = {
  /** Paragraphs of the full story. */
  body?: string[]
  /** More photos, shown under the story. */
  gallery?: ImageRef[]
}

export type NewsStoryPage = NewsStory & NewsStoryDetails

export type NewsPage = {
  intro: UpdatesIntro
  /** Category filter options, in order. Categories with no stories are left out of the filter. */
  categories: NewsCategory[]
  /** Newest first. The first story that matches the filters is shown large. */
  stories: NewsStory[]
  cta: UpdatesCta
  /** Stand-ins on a story page while its details are missing (the design's bracketed text). */
  placeholders: { body: string[]; gallery: number }
}

// ── /events ─────────────────────────────────────────────────────────────────

/** A row under an event: a date (or text such as "Open now") with its label. */
export type EventDate = { label: string; date?: IsoDate; text?: string }

/** A file attached to an event. `href` is null until the file is uploaded. */
export type Attachment = { name: string; href: string | null }

export type UpdateEvent = {
  id: string
  /** An event type key (EventsPage.types). */
  type: string
  title: string
  text: string
  venue: string
  /** The day it happens. It decides upcoming or past; null (not set yet) counts as upcoming. */
  date: IsoDate
  /** Last day of an event that runs over several days. */
  endDate?: IsoDate
  /** Registration is open now: shown first, highlighted, and always upcoming. */
  registrationOpen?: boolean
  /** Rows shown while the event is upcoming (event day, deadlines). Past events show "Held on" instead. */
  dates: EventDate[]
  attachments?: Attachment[]
  /** A button linking out: register, the course page, the full story. Without one, the card shows info only. */
  action?: PageLink
}

export type EventsPage = {
  intro: UpdatesIntro
  /** Type filter options, in order. */
  types: FilterOption[]
  /** Upcoming first (soonest first), then past (newest first). */
  events: UpdateEvent[]
  cta: UpdatesCta
}

// ── /notices ────────────────────────────────────────────────────────────────

export type Notice = {
  /** Opens the notice from a link: /notices#id. */
  id: string
  /** A notice category key (NoticesPage.categories). */
  category: string
  date: IsoDate
  title: string
  /** Pinned notices stay on top. */
  pinned?: boolean
  /** The notice's PDF. Null until it is uploaded; the viewer shows a stand-in page meanwhile. */
  file: string | null
  /** A web page with the same news (e.g. the admission page). The home page links there instead of the PDF. */
  link?: string
}

export type NoticesPage = {
  intro: UpdatesIntro
  categories: FilterOption[]
  /** Pinned first, then newest first. */
  notices: Notice[]
  /** The box under the list. */
  help: { title: string; text: string; link: PageLink }
  /** The stand-in page shown in the viewer while a notice's PDF is missing. */
  preview: { reference: string; text: string; signatory: string; designation: string }
  cta?: UpdatesCta
}
