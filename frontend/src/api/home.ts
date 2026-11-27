import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { glanceStats } from "@/features/home/data/about"
import { heroContent, heroSlides, quickLinks } from "@/features/home/data/hero"
import type { HeroSlide, QuickLinkIcon } from "@/features/home/types"

/** The homepage's editable content (Admin → Home page). */
export type HomeContent = {
  hero: { kicker: string; title: string; lead: string }
  slides: HeroSlide[]
  quickLinks: { label: string; meta: string; href: string; icon: QuickLinkIcon; highlight: boolean }[]
  figures: { value: string; label: string }[]
}

type ApiHome = {
  hero_kicker: string | null
  hero_title: string | null
  hero_lead: string | null
  quick_links: {
    label: string
    meta: string | null
    url: string
    icon: QuickLinkIcon | null
    style: "normal" | "highlight"
  }[]
  figures: { value: string; label: string }[]
  media: { hero_slides: { url: string; alt_text: string | null; image_position: string | null }[] }
}

/** What the homepage showed from its own code; also fills any list the CMS leaves empty. */
export const staticHomeContent: HomeContent = {
  hero: heroContent,
  slides: heroSlides,
  quickLinks: quickLinks.map(({ label, meta, href, icon, highlight }) => ({
    label,
    meta,
    href,
    icon,
    highlight: !!highlight,
  })),
  figures: glanceStats.map(({ value, label }) => ({ value, label })),
}

export function toHomeContent(data: ApiHome): HomeContent {
  const slides = data.media.hero_slides.map((file) => ({
    src: file.url,
    alt: file.alt_text ?? "",
    position: file.image_position ?? undefined,
  }))
  const links = data.quick_links.map((link) => ({
    label: link.label,
    meta: link.meta ?? "",
    href: link.url,
    icon: link.icon ?? "programs",
    highlight: link.style === "highlight",
  }))
  return {
    hero: {
      kicker: data.hero_kicker ?? "",
      title: data.hero_title ?? staticHomeContent.hero.title,
      lead: data.hero_lead ?? "",
    },
    slides: slides.length ? slides : staticHomeContent.slides,
    quickLinks: links.length ? links : staticHomeContent.quickLinks,
    figures: data.figures.length ? data.figures : staticHomeContent.figures,
  }
}

export async function getHomeContent(): Promise<HomeContent> {
  const response = await api.get<{ data: ApiHome }>(ENDPOINTS.HOME)
  return toHomeContent(response.data.data)
}
