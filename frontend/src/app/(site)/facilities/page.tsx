import { Fragment } from "react"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero, type Crumb } from "@/components/shared/page-hero"
import { SectionNav } from "@/components/shared/section-nav"
import { aboutLinks } from "@/config/site"
import { CampusSpaces } from "@/features/about/components/campus-spaces"
import { ComingSoon } from "@/features/about/components/coming-soon"
import {
  AccommodationSection,
  ClassroomsSection,
  LabsSection,
  LibrarySection,
  TransportSection,
} from "@/features/about/components/facility-sections"
import { getCachedFacilitiesPage, withPageHeader } from "@/api/cached"
import { facilitiesPage } from "@/features/about/data/facilities"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = aboutLinks.facilities
const { intro: baseIntro } = facilitiesPage
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: aboutLinks.about },
  { name: "Facilities", path },
]

/** The page's sections in order. A section, and its section nav link, only appears when it has content. */
const pageSections = ({
  labs,
  classrooms,
  library,
  transport,
  accommodation,
  campus,
  comingSoon,
}: typeof facilitiesPage) =>
  [
    labs && { id: "labs", label: "Labs", content: <LabsSection id="labs" content={labs} /> },
    classrooms && {
      id: "classrooms",
      label: "Classrooms",
      content: <ClassroomsSection id="classrooms" content={classrooms} />,
    },
    library && { id: "library", label: "Library", content: <LibrarySection id="library" content={library} /> },
    transport && {
      id: "transport",
      label: "Transport",
      content: <TransportSection id="transport" content={transport} />,
    },
    accommodation && {
      id: "accommodation",
      label: "Accommodation",
      content: <AccommodationSection id="accommodation" content={accommodation} />,
    },
    campus && { id: "campus", label: "Campus life", content: <CampusSpaces id="campus" campus={campus} /> },
    comingSoon && { id: "soon", label: "Coming soon", content: <ComingSoon id="soon" content={comingSoon} /> },
  ].filter((section) => section !== undefined)

export async function generateMetadata() {
  const { intro } = await withPageHeader("facilities", baseIntro)
  return buildMetadata({
    title: "Facilities",
    description: intro.summary,
    path,
    image: intro.image?.src,
  })
}

export default async function FacilitiesPage() {
  const page = await getCachedFacilitiesPage()
  const { intro, cta } = await withPageHeader("facilities", page.intro)
  const sections = pageSections(page)
  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({
            type: "WebPage",
            path,
            title: intro.title,
            description: intro.summary,
            image: intro.image?.src,
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PageHero titleId="facilities-title" crumbs={crumbs} {...intro} />
      {sections.length > 0 && (
        <SectionNav sections={sections.map(({ id, label }) => ({ id, label }))} apply={facilitiesPage.apply} />
      )}

      {sections.map((section) => (
        <Fragment key={section.id}>{section.content}</Fragment>
      ))}

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
