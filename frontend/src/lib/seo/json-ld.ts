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

/** Crumbs without a path (shown as plain text) are left out. */
export function breadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items
      .filter((item): item is { name: string; path: string } => Boolean(item.path))
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
  }
}

type PageInput = {
  /** e.g. "AboutPage", "WebPage", "ImageGallery". */
  type: string
  path: string
  title: string
  description: string
  image?: string
  /** Photos on the page (an image gallery). */
  images?: { src: string; title: string }[]
}

/** A content page of the department site (e.g. /about, /facilities, /gallery). */
export function pageJsonLd({ type, path, title, description, image, images }: PageInput) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: absoluteUrl(path),
    ...(image && { primaryImageOfPage: absoluteUrl(image) }),
    ...(images && {
      associatedMedia: images.map((photo) => ({
        "@type": "ImageObject",
        contentUrl: absoluteUrl(photo.src),
        caption: photo.title,
      })),
    }),
    about: { "@type": "CollegeOrUniversity", name: siteConfig.name, url: siteConfig.url },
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
