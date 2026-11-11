import { getCachedGallery } from "@/api/cached"
import { Section } from "@/components/shared/section"
import { GalleryBrowser } from "@/features/home/components/gallery-browser"

/** The home page's gallery: the first photos from the CMS, filterable by category. */
export async function Gallery() {
  const { photos, categories } = await getCachedGallery()
  if (photos.length === 0) return null

  return (
    <Section id="gallery">
      <GalleryBrowser photos={photos} filters={[{ value: "all", label: "All" }, ...categories]} />
    </Section>
  )
}
