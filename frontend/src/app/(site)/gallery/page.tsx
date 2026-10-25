import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero, type Crumb } from "@/components/shared/page-hero"
import { Section } from "@/components/shared/section"
import { GalleryAlbums } from "@/features/about/components/gallery-albums"
import { GalleryFilterProvider } from "@/features/about/components/gallery-filter"
import { GalleryGrid } from "@/features/about/components/gallery-grid"
import { galleryPage } from "@/features/about/data/gallery"
import { galleryItems } from "@/features/home/data/gallery"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = "/gallery"
const { intro } = galleryPage
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Gallery", path },
]

export const metadata = buildMetadata({
  title: "Gallery",
  description: intro.summary,
  path,
  image: galleryItems[0]?.src,
})

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({
            type: "ImageGallery",
            path,
            title: intro.title,
            description: intro.summary,
            images: galleryItems.map(({ src, title }) => ({ src, title })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <GalleryFilterProvider>
        <PageHero titleId="gallery-title" crumbs={crumbs} className="pb-10" {...intro}>
          <GalleryAlbums albums={galleryPage.albums} />
        </PageHero>
        <Section id="gallery">
          <GalleryGrid albums={galleryPage.albums} placeholders={galleryPage.placeholders} note={galleryPage.note} />
        </Section>
      </GalleryFilterProvider>

      <AdmissionCta className="mt-16 sm:mt-24" />
    </>
  )
}
