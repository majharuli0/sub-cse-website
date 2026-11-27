import { getCachedGallery, withPageHeader } from "@/api/cached"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero, type Crumb } from "@/components/shared/page-hero"
import { Section } from "@/components/shared/section"
import { aboutLinks } from "@/config/site"
import { GalleryAlbums } from "@/features/about/components/gallery-albums"
import { GalleryFilterProvider } from "@/features/about/components/gallery-filter"
import { GalleryGrid } from "@/features/about/components/gallery-grid"
import { galleryPage } from "@/features/about/data/gallery"
import { buildAlbums } from "@/features/about/gallery"

import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = aboutLinks.gallery
const { intro: baseIntro } = galleryPage
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: aboutLinks.about },
  { name: "Gallery", path },
]

export async function generateMetadata() {
  const [{ photos }, { intro }] = await Promise.all([getCachedGallery(), withPageHeader("gallery", baseIntro)])
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: photos[0]?.src })
}

export default async function GalleryPage() {
  const { intro, cta } = await withPageHeader("gallery", baseIntro)
  // The albums and photos come from Laravel; the page's intro stays in the static file.
  const { photos, albums: albumList } = await getCachedGallery()
  const albums = buildAlbums({ albums: albumList, placeholders: [] }, photos)

  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({
            type: "ImageGallery",
            path,
            title: intro.title,
            description: intro.summary,
            images: photos.map(({ src, title }) => ({ src, title })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <GalleryFilterProvider>
        <PageHero titleId="gallery-title" crumbs={crumbs} className="pb-10" {...intro}>
          <GalleryAlbums albums={albums} />
        </PageHero>
        <Section id="gallery">
          <GalleryGrid albums={albums} />
        </Section>
      </GalleryFilterProvider>

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
