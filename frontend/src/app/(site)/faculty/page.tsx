import { getCachedFaculty, withPageHeader } from "@/api/cached"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { Directory } from "@/components/shared/directory"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { peopleLinks } from "@/config/site"
import { FacultyCard, personGrid } from "@/features/people/components/person-card"
import { facultyPage } from "@/features/people/data/faculty"
import { absoluteUrl, breadcrumbJsonLd, pageJsonLd, peopleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = peopleLinks.faculty
// The faculty come from Laravel; the page's text around them stays in the static file.
const { intro: baseIntro, cta: baseCta } = facultyPage
// "People" has no page of its own (like "About" on the About pages).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "People" }, { name: "Faculty", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("faculty", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

export default async function FacultyPage() {
  const { intro, cta } = await withPageHeader("faculty", baseIntro, baseCta)
  const { members, groups: allGroups } = await getCachedFaculty()
  // A role with no members would only ever show the empty state.
  const groups = allGroups.filter((group) => members.some((member) => member.group === group.key))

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
            people: members.map((member) => ({
              name: member.name,
              role: member.role,
              url: absoluteUrl(`${path}/${member.slug}`),
              sameAs: member.profileUrl,
              image: member.photo?.src,
            })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="faculty-title" crumbs={crumbs} {...intro} />
      <Directory
        copy={{
          search: { label: "Search faculty by name", placeholder: "Search by name or field" },
          noun: "faculty members",
          empty: { hint: "Try another name or field, or clear the search.", reset: "Show all faculty" },
        }}
        filters={[
          {
            key: "role",
            label: "Role",
            all: "All roles",
            ariaLabel: "Filter faculty by role",
            options: groups.map((group) => ({ value: group.key, label: group.label })),
          },
        ]}
        items={members.map((member) => ({
          key: String(member.id),
          groups: { role: member.group },
          text: `${member.name} ${member.role} ${member.tag}`,
          card: <FacultyCard member={member} layout="grid" />,
        }))}
        gridClassName={personGrid}
      />

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
