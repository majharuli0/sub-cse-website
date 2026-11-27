import { getCachedStaff, withPageHeader } from "@/api/cached"
import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { Directory } from "@/components/shared/directory"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { peopleLinks } from "@/config/site"
import { PersonCard, personGrid } from "@/features/people/components/person-card"
import { staffPage } from "@/features/people/data/staff"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = peopleLinks.staff
// The staff come from Laravel; the page's text around them stays in the static file.
const { intro: baseIntro, cta: baseCta } = staffPage
// "People" has no page of its own (like "About" on the About pages).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "People" }, { name: "Staff", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("staff", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

export default async function StaffPage() {
  const { intro, cta } = await withPageHeader("staff", baseIntro, baseCta)
  const { members, teams: allTeams } = await getCachedStaff()
  // A team with no one in it would only ever show the empty state.
  const teams = allTeams.filter((team) => members.some((member) => member.team === team.value))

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
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="staff-title" crumbs={crumbs} {...intro} />
      {members.length === 0 ? (
        <Container className="pt-10">
          <p className="rounded-md border border-dashed border-line-strong px-6 py-10 text-center text-muted-foreground">
            No staff listed yet.
          </p>
        </Container>
      ) : (
        <Directory
          copy={{
            search: { label: "Search staff by name", placeholder: "Search by name or role" },
            noun: "staff members",
            empty: { hint: "Try another name or team, or clear the search.", reset: "Show all staff" },
          }}
          filters={[
            { key: "team", label: "Team", all: "All teams", ariaLabel: "Filter staff by team", options: teams },
          ]}
          items={members.map((member) => ({
            key: member.id,
            groups: { team: member.team },
            text: `${member.name} ${member.role} ${member.tag}`,
            card: <PersonCard {...member} layout="grid" />,
          }))}
          gridClassName={personGrid}
        />
      )}

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} actions={cta?.actions} />
    </>
  )
}
