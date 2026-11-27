import { getCachedNews, withPageHeader } from "@/api/cached"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { updateLinks } from "@/config/site"
import { storyPath } from "@/features/updates/components/news-card"
import { NewsDirectory } from "@/features/updates/components/news-directory"
import { newsPage } from "@/features/updates/data/news"
import { breadcrumbJsonLd, itemListJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = updateLinks.news
// The stories come from Laravel; the page's text around them stays in the static file.
const { intro: baseIntro, cta: baseCta } = newsPage
// "Updates" has no page of its own (like "People" on the faculty page).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Updates" }, { name: "News", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("news", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

export default async function NewsPage() {
  const { intro, cta } = await withPageHeader("news", baseIntro, baseCta)
  const { stories, categories } = await getCachedNews()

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
            items: stories.map((story) => ({ name: story.title, path: storyPath(story) })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="news-title" crumbs={crumbs} {...intro} />
      <NewsDirectory categories={categories} stories={stories} />

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} primary={cta.primary} />
    </>
  )
}
