import { siteConfig } from "@/config/site"

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString()

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: siteConfig.name,
    url: siteConfig.url,
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

type ProgramInput = { slug: string; title: string; summary: string; image: { src: string } }

/** An academic program page (e.g. /courses/bsc-in-cse). */
export function programJsonLd(program: ProgramInput) {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    name: program.title,
    description: program.summary,
    url: absoluteUrl(`/courses/${program.slug}`),
    image: absoluteUrl(program.image.src),
    provider: { "@type": "CollegeOrUniversity", name: siteConfig.name, url: siteConfig.url },
  }
}
