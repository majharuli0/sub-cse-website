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

type PersonInput = {
  name: string
  role: string
  url?: string
  image?: string
  sameAs?: string | string[]
  /** Their employer, when it isn't the department (alumni). */
  employer?: string
}

type PeopleInput = {
  path: string
  title: string
  people: PersonInput[]
  /** How each Person relates to the department: they work there (faculty) or studied there (alumni). */
  relation?: "worksFor" | "alumniOf"
}

/** People listed on a page (e.g. /faculty, /alumni), each a Person linked to the department. */
export function peopleJsonLd({ path, title, people, relation = "worksFor" }: PeopleInput) {
  const department = { "@type": "CollegeOrUniversity", name: siteConfig.name, url: siteConfig.url }
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    url: absoluteUrl(path),
    numberOfItems: people.length,
    itemListElement: people.map((person, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: person.name,
        jobTitle: person.role,
        ...(person.url && { url: person.url }),
        ...(person.image && { image: absoluteUrl(person.image) }),
        ...(person.sameAs && { sameAs: person.sameAs }),
        [relation]: department,
        ...(person.employer && { worksFor: { "@type": "Organization", name: person.employer } }),
      },
    })),
  }
}

type ProfileInput = PersonInput & {
  path: string
  email?: string
  /** The person's page elsewhere, e.g. their university profile. */
  sameAs?: string | string[]
  knowsAbout?: string[]
}

/** A person's profile page (e.g. /faculty/[slug]). */
export function profileJsonLd({ path, name, role, url, image, email, sameAs, knowsAbout }: ProfileInput) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "Person",
      name,
      jobTitle: role,
      url,
      ...(image && { image: absoluteUrl(image) }),
      ...(email && { email }),
      ...(sameAs && { sameAs }),
      ...(knowsAbout && knowsAbout.length > 0 && { knowsAbout }),
      worksFor: { "@type": "CollegeOrUniversity", name: siteConfig.name, url: siteConfig.url },
    },
  }
}

const department = { "@type": "CollegeOrUniversity", name: siteConfig.name, url: siteConfig.url }

type ArticleInput = {
  path: string
  title: string
  description: string
  image?: string
  /** ISO date; left out while unknown. */
  datePublished?: string | null
  /** The same story published elsewhere (e.g. on sub.ac.bd). */
  sameAs?: string | string[]
}

/** A news story page (e.g. /news/[slug]). */
export function newsArticleJsonLd({ path, title, description, image, datePublished, sameAs }: ArticleInput) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    ...(image && { image: [absoluteUrl(image)] }),
    ...(datePublished && { datePublished }),
    ...(sameAs && { sameAs }),
    author: department,
    publisher: { ...department, logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo.png") } },
  }
}

/** Pages listed on a page (e.g. the stories on /news), in order. */
export function itemListJsonLd({
  path,
  title,
  items,
}: {
  path: string
  title: string
  items: { name: string; path: string }[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    url: absoluteUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}

type EventInput = {
  name: string
  description: string
  /** ISO dates. */
  startDate: string
  endDate?: string | null
  venue: string
  /** Where to register or read more, if anywhere. */
  url?: string
}

/** Events listed on a page (e.g. /events), each an Event organized by the department. */
export function eventsJsonLd({ path, title, events }: { path: string; title: string; events: EventInput[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    url: absoluteUrl(path),
    numberOfItems: events.length,
    itemListElement: events.map((event, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Event",
        name: event.name,
        description: event.description,
        startDate: event.startDate,
        ...(event.endDate && { endDate: event.endDate }),
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Place", name: event.venue },
        ...(event.url && { url: absoluteUrl(event.url) }),
        organizer: department,
      },
    })),
  }
}
