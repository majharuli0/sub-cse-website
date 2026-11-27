import { getCachedAlumni, withPageHeader } from "@/api/cached"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { Directory } from "@/components/shared/directory"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { peopleLinks } from "@/config/site"
import { AlumniCard } from "@/features/people/components/alumni-card"
import { alumniPage } from "@/features/people/data/alumni"
import { breadcrumbJsonLd, pageJsonLd, peopleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = peopleLinks.alumni
const { intro: baseIntro, cta: baseCta } = alumniPage
// "People" has no page of its own (like "About" on the About pages).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "People" }, { name: "Alumni", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("alumni", baseIntro)
  return buildMetadata({ title: "Alumni", description: intro.summary, path, image: intro.image?.src })
}

export default async function AlumniPage() {
  const { intro, cta } = await withPageHeader("alumni", baseIntro, baseCta)
  const { alumni, countries } = await getCachedAlumni()

  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({
            type: "CollectionPage",
            path,
            title: intro.title,
            description: intro.summary,
            image: intro.image?.src,
          }),
          peopleJsonLd({
            path,
            title: intro.title,
            relation: "alumniOf",
            people: alumni.map((person) => ({ name: person.name, role: person.role, employer: person.company })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="alumni-title" crumbs={crumbs} {...intro} />
      <Directory
        copy={{
          search: { label: "Search alumni", placeholder: "Search by name, company or role" },
          noun: "alumni",
          empty: { hint: "Try another name, company or country, or clear the search.", reset: "Show all alumni" },
        }}
        filters={[
          {
            key: "country",
            label: "Country",
            all: "All countries",
            ariaLabel: "Filter alumni by country",
            options: countries,
          },
        ]}
        items={alumni.map((person, i) => ({
          key: person.id,
          groups: { country: person.location },
          text: `${person.name} ${person.role} ${person.company} ${person.location}`,
          card: <AlumniCard person={person} index={i} layout="grid" />,
        }))}
        gridClassName="grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4"
      />

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} actions={cta?.actions} />
    </>
  )
}
