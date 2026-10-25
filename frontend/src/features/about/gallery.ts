import type { GalleryPage, ImageRef } from "@/features/about/types"
import type { GalleryItem } from "@/features/home/types"

export type Album = { name: string; cover?: ImageRef; photos: GalleryItem[]; placeholders: string[] }

/**
 * The gallery's albums: the page's own order first, then any album that only a photo or
 * placeholder mentions (so nothing from the API is dropped). An album's cover is set on
 * the page or defaults to its first photo; an album with no photos has none.
 */
export function buildAlbums(page: Pick<GalleryPage, "albums" | "placeholders">, photos: GalleryItem[]): Album[] {
  const names = new Set([
    ...page.albums.map((album) => album.name),
    ...photos.map((photo) => photo.album),
    ...page.placeholders.map((slot) => slot.album),
  ])

  return [...names].map((name) => {
    const albumPhotos = photos.filter((photo) => photo.album === name)
    const first = albumPhotos[0]
    return {
      name,
      cover:
        page.albums.find((album) => album.name === name)?.cover ??
        (first && { src: first.src, alt: "", position: first.position }),
      photos: albumPhotos,
      placeholders: page.placeholders.filter((slot) => slot.album === name).map((slot) => slot.title),
    }
  })
}
