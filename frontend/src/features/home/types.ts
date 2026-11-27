
// Shapes for the landing page content. When the Laravel endpoints exist, the
// API should return these same shapes so the components don't change.

export type ImageRef = { src: string; alt: string; position?: string }

export type HeroSlide = ImageRef

/** Icons a shortcut card can use; the same keys as the Home page editor's Icon choice. */
export type QuickLinkIcon = "admission" | "programs" | "people" | "events" | "research" | "notices" | "news" | "contact"

export type QuickLink = { label: string; meta: string; href: string; icon: QuickLinkIcon; highlight?: boolean }

/** The "News and events" section's picks from the Updates lists (features/updates/data). */
export type HomeNews = {
  /** How many stories to list under the large one (featured stories first, then the newest). */
  latest: number
  /** How many of the next upcoming events to show. */
  upcoming: number
  /** How many notices to show: the first ones from the notices list (from Laravel), pinned first. */
  notices: number
}

export type ProgramLevel = "ug" | "pg" | "short"
export type Program = {
  level: ProgramLevel
  levelLabel?: string
  title: string
  meta: string
  href: string
  image: ImageRef
}

export type ResearchCard = { tag: string; title: string; meta: string; href: string }

/** A photo category from the CMS (e.g. "Events"); the home gallery filters by it. Empty when none. */
export type GalleryCategory = string
export type GalleryItem = ImageRef & {
  title: string
  category: GalleryCategory
  album: string
  width: number
  height: number
}

/** Icons a homepage mission card can use; the same keys as the Department details editor. */
export type MissionIcon = "idea" | "spark" | "globe"

export type MissionPillar = { icon: MissionIcon; title: string; description: string }
