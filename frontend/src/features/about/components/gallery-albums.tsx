"use client"

import Image from "next/image"
import { Camera } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { useGalleryFilter } from "@/features/about/components/gallery-filter"
import type { GalleryAlbum } from "@/features/about/types"
import { galleryItems } from "@/features/home/data/gallery"

const photoCount = (album: string) => {
  const n = galleryItems.filter((item) => item.album === album).length
  return n ? `${n} ${n === 1 ? "photo" : "photos"}` : "[Count] photos"
}

/** Album cards under the gallery title. Picking one filters the grid; picking it again shows all. */
export function GalleryAlbums({ albums }: { albums: GalleryAlbum[] }) {
  const { album: current, setAlbum } = useGalleryFilter()

  return (
    <ul
      aria-label="Albums"
      className="flex [scrollbar-width:thin] gap-3 overflow-x-auto pb-1.5 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 xl:grid-cols-5"
    >
      {albums.map((album, i) => {
        const active = album.name === current
        return (
          <Reveal as="li" key={album.name} index={i} className="w-[180px] shrink-0 sm:w-auto">
            <button
              type="button"
              aria-pressed={active}
              onClick={() => setAlbum(active ? "all" : album.name)}
              className="flex size-full flex-col rounded-[14px] border border-line bg-card p-2.5 text-left transition-[translate,box-shadow] duration-250 ease-soft hover:-translate-y-[3px] hover:shadow-card aria-pressed:border-heading aria-pressed:ring-1 aria-pressed:ring-heading aria-pressed:ring-inset motion-reduce:hover:translate-y-0"
            >
              <span className="relative block h-[120px] overflow-hidden rounded-[10px] bg-placeholder">
                {album.cover ? (
                  <Image
                    src={album.cover.src}
                    alt={album.cover.alt}
                    fill
                    sizes="(min-width: 1101px) 220px, (min-width: 561px) 30vw, 180px"
                    className="object-cover"
                    style={{ objectPosition: album.cover.position }}
                  />
                ) : (
                  <span className="stripe-placeholder absolute inset-0 flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground">
                    <Camera aria-hidden strokeWidth={1.6} className="size-7 text-subtle" />
                    Photo needed
                  </span>
                )}
              </span>
              <span className="mt-2.5 text-[15px] leading-[1.3] font-semibold text-heading">{album.name}</span>
              <span className="mt-0.5 text-[13px] text-muted-foreground">{photoCount(album.name)}</span>
            </button>
          </Reveal>
        )
      })}
    </ul>
  )
}
