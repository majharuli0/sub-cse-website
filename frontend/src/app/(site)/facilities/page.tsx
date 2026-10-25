import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero, type Crumb } from "@/components/shared/page-hero"
import { SectionNav } from "@/components/shared/section-nav"
import { CampusSpaces } from "@/features/about/components/campus-spaces"
import { ComingSoon } from "@/features/about/components/coming-soon"
import {
  AccommodationSection,
  ClassroomsSection,
  LabsSection,
  LibrarySection,
  TransportSection,
} from "@/features/about/components/facility-sections"
import { facilitiesPage } from "@/features/about/data/facilities"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = "/facilities"
const { intro } = facilitiesPage
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Facilities", path },
]

const sections = [
  { id: "labs", label: "Labs" },
  { id: "classrooms", label: "Classrooms" },
  { id: "library", label: "Library" },
  { id: "transport", label: "Transport" },
  { id: "accommodation", label: "Accommodation" },
  { id: "campus", label: "Campus life" },
  { id: "soon", label: "Coming soon" },
]

export const metadata = buildMetadata({
  title: "Facilities",
  description: intro.summary,
  path,
  image: intro.image?.src,
})

export default function FacilitiesPage() {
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
      <SectionNav sections={sections} apply={facilitiesPage.apply} />

      <LabsSection id="labs" content={facilitiesPage.labs} />
      <ClassroomsSection id="classrooms" content={facilitiesPage.classrooms} />
      <LibrarySection id="library" content={facilitiesPage.library} />
      <TransportSection id="transport" content={facilitiesPage.transport} />
      <AccommodationSection id="accommodation" content={facilitiesPage.accommodation} />
      <CampusSpaces id="campus" campus={facilitiesPage.campus} />
      <ComingSoon id="soon" content={facilitiesPage.comingSoon} />

      <AdmissionCta className="mt-16 sm:mt-24" />
    </>
  )
}
