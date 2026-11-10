import { getCachedNotices } from "@/api/cached"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { updateLinks } from "@/config/site"
import { NoticeBoard } from "@/features/updates/components/notice-board"
import { noticesPage } from "@/features/updates/data/notices"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = updateLinks.notices
// The notices come from Laravel; the page's text around them stays in the static file.
const { intro, help, cta } = noticesPage
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Updates" }, { name: "Notices", path }]

export const metadata = buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })

export default async function NoticesPage() {
  const { notices, categories } = await getCachedNotices()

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
      <PanelHero titleId="notices-title" crumbs={crumbs} {...intro} />
      <NoticeBoard categories={categories} notices={notices} help={help} />

      {/* The design's band here is the admission one. */}
      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} primary={cta?.primary} />
    </>
  )
}
