import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { peopleLinks } from "@/config/site"
import { FacultyDirectory } from "@/features/people/components/faculty-directory"
import { facultyPage, facultyProfileUrl } from "@/features/people/data/faculty"
import { absoluteUrl, breadcrumbJsonLd, pageJsonLd, peopleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = peopleLinks.faculty
const { intro, groups, members, cta } = facultyPage
// "People" has no page of its own (like "About" on the About pages).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "People" }, { name: "Faculty", path }]

export const metadata = buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })

export default function FacultyPage() {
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
              sameAs: facultyProfileUrl(member.id),
              image: member.photo?.src,
            })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="faculty-title" crumbs={crumbs} {...intro} />
      <FacultyDirectory groups={groups} members={members} />

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
