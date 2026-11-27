import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { Reveal } from "@/components/shared/reveal"
import { researchLinks } from "@/config/site"
import { AreaCard, areaPath, JournalCard } from "@/features/research/components/area-card"
import { getCachedFaculty, getCachedResearchAreas, withPageHeader } from "@/api/cached"
import { researchAreasPage } from "@/features/research/data/areas"
import { areaFaculty } from "@/features/research/faculty"
import { breadcrumbJsonLd, itemListJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = researchLinks.areas
const { intro: baseIntro, journal, cta: baseCta } = researchAreasPage
// "Research" has no page of its own (like "People" on the faculty page).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Research" }, { name: "Research areas", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("research", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

export default async function ResearchAreasPage() {
  const { intro, cta } = await withPageHeader("research", baseIntro, baseCta)
  const [areas, { members }] = await Promise.all([getCachedResearchAreas(), getCachedFaculty()])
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
          itemListJsonLd({
            path,
            title: intro.title,
            items: areas.map((area) => ({ name: area.name, path: areaPath(area) })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="research-title" crumbs={crumbs} {...intro} />

      <Container>
        {/* 3 per row from `xl`, 2 from `sm`; the journal card fills the row after the areas. */}
        <ul className="mt-7 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {areas.map((area, i) => (
            <Reveal as="li" key={area.slug} index={i} className="min-w-0">
              <AreaCard area={area} faculty={areaFaculty(area, members)} />
            </Reveal>
          ))}
          <Reveal as="li" index={areas.length} className="min-w-0">
            <JournalCard journal={journal} />
          </Reveal>
        </ul>
      </Container>

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
