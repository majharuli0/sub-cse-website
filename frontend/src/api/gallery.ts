import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import type { GalleryAlbum } from "@/features/about/types"
import type { GalleryItem } from "@/features/home/types"

type ApiAsset = {
  url: string
  width: number | null
  height: number | null
  alt_text: string | null
  image_position: string | null
}
type ApiCategory = { slug: string; name: string; sort_order: number }
type ApiAlbum = { slug: string; title: string; sort_order: number; cover: ApiAsset | null }
type ApiPhoto = {
  title: string | null
  caption: string | null
  sort_order: number
  category: ApiCategory | null
  media: ApiAsset
}

const MAX = { params: { per_page: 100 } }

/** Every photo of an album: the API pages its photos (100 at most per page), so read them all. */
async function albumPhotos(slug: string) {
  const photos: ApiPhoto[] = []
  for (let page = 1; ; page++) {
    const res = await api.get<{ data: ApiPhoto[]; meta: { pagination: { last_page: number } } }>(
      ENDPOINTS.GALLERY_ITEMS(slug),
      { params: { per_page: 100, page } }
    )
    photos.push(...res.data.data)
    if (page >= res.data.meta.pagination.last_page) return photos
  }
}

/**
 * The gallery: published albums (in order) and their photos, plus the photo categories that have
 * photos (for the home page's filter). Photos are in their CMS order across all albums, so the home
 * page's first tiles are the first photos. Albums without photos are left out.
 */
export async function getGallery() {
  const [categories, albums] = await Promise.all([
    api.get<{ data: ApiCategory[] }>(ENDPOINTS.GALLERY_CATEGORIES, MAX),
    api.get<{ data: ApiAlbum[] }>(ENDPOINTS.GALLERIES, MAX),
  ])
  const ordered = [...albums.data.data].sort((a, b) => a.sort_order - b.sort_order)
  const items = await Promise.all(ordered.map((album) => albumPhotos(album.slug)))

  const photos = ordered
    .flatMap((album, albumIndex) =>
      items[albumIndex].map((photo) => {
        const title = photo.title?.trim() || photo.caption?.trim() || album.title
        const item: GalleryItem = {
          src: photo.media.url,
          alt: photo.media.alt_text?.trim() || title,
          title,
          category: photo.category?.name ?? "",
          album: album.title,
          // The viewer sizes photos by their shape; 4:3 when the CMS didn't record one.
          width: photo.media.width ?? 4,
          height: photo.media.height ?? 3,
          position: photo.media.image_position ?? undefined,
        }
        return { item, order: [photo.sort_order, albumIndex] as const }
      })
    )
    .sort((a, b) => a.order[0] - b.order[0] || a.order[1] - b.order[1])
    .map(({ item }) => item)

  const withPhotos = ordered.filter((album) => photos.some((photo) => photo.album === album.title))
  return {
    photos,
    albums: withPhotos.map((album): GalleryAlbum => ({
      name: album.title,
      cover: album.cover
        ? { src: album.cover.url, alt: "", position: album.cover.image_position ?? undefined }
        : undefined,
    })),
    categories: [...categories.data.data]
      .sort((a, b) => a.sort_order - b.sort_order)
      .filter((category) => photos.some((photo) => photo.category === category.name))
      .map((category) => ({ value: category.name, label: category.name })),
  }
}
