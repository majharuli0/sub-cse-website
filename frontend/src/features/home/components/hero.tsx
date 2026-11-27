import type { HomeContent } from "@/api/home"
import { HeroCarousel } from "@/features/home/components/hero-carousel"

export function Hero({ home }: { home: HomeContent }) {
  return <HeroCarousel slides={home.slides} content={home.hero} />
}
