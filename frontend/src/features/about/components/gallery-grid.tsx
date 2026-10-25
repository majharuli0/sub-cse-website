"use client"

import { useState } from "react"
import Image from "next/image"
import { Maximize2 } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { FilterPills } from "@/components/shared/filter-pills"
import { ParallaxImage } from "@/components/shared/parallax"
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder"
import { SectionHeader } from "@/components/shared/section"
import { useGalleryFilter } from "@/features/about/components/gallery-filter"
import type { GalleryPage } from "@/features/about/types"
import { CARD_SPRING, cardId, GalleryCell, Lightbox, type Viewer } from "@/features/home/components/gallery-browser"
import { galleryItems } from "@/features/home/data/gallery"
import type { GalleryItem } from "@/features/home/types"
import { cn } from "@/lib/utils"

type Slot = { album: string; title: string; photo?: GalleryItem }

/**
 * Every photo grouped by album (in album order), each album's missing photos last.
 * The first tile is large while all albums are shown.
 */
export function GalleryGrid({ albums, placeholders, note }: Pick<GalleryPage, "albums" | "placeholders" | "note">) {
  const { album, setAlbum } = useGalleryFilter()
  const [viewer, setViewer] = useState<Viewer | null>(null)

  const slots: Slot[] = albums.flatMap(({ name }) => [
    ...galleryItems
      .filter((item) => item.album === name)
      .map((item) => ({ album: name, title: item.title, photo: item })),
    ...placeholders.filter((slot) => slot.album === name),
  ])
  const shown = slots.filter((slot) => album === "all" || slot.album === album)
  const photos = shown.flatMap((slot) => (slot.photo ? [slot.photo] : []))
  const featured = album === "all"

  return (
    <>
      <SectionHeader
        title={featured ? "All photos" : album}
        subtitle={featured ? "Pick an album above or filter below." : "Photos from this album."}
        actions={
          <FilterPills
            options={[{ value: "all", label: "All" }, ...albums.map(({ name }) => ({ value: name, label: name }))]}
            value={album}
            onChange={setAlbum}
            label="Filter albums"
          />
        }
      />

      <ul className="grid auto-rows-[140px] grid-cols-2 gap-2.5 sm:auto-rows-[190px] sm:gap-3.5 lg:auto-rows-[240px] lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map(({ title, photo }, i) => (
            <GalleryCell
              key={photo?.src ?? title}
              delay={(i % 6) * 0.08}
              className={cn(featured && i === 0 && "col-span-2 row-span-2")}
            >
              {photo ? (
                <PhotoTile
                  item={photo}
                  expanded={viewer !== null && photos[viewer.origin] === photo}
                  onOpen={() => {
                    const index = photos.indexOf(photo)
                    setViewer({ origin: index, current: index })
                  }}
                />
              ) : (
                <PhotoPlaceholder caption={title} className="h-full" />
              )}
            </GalleryCell>
          ))}
        </AnimatePresence>
      </ul>
      {note && <p className="mt-5 text-sm text-subtle">{note}</p>}

      <AnimatePresence>
        {viewer && photos[viewer.current] && (
          <Lightbox
            items={photos}
            viewer={viewer}
            onStep={(current) => setViewer({ ...viewer, current })}
            onClose={() => setViewer(null)}
            tagOf={(item) => item.album}
          />
        )}
      </AnimatePresence>
    </>
  )
}

/** Photo with its album and caption; it expands into the lightbox (shared layoutId). */
function PhotoTile({ item, expanded, onOpen }: { item: GalleryItem; expanded: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${item.title}`}
      className="group relative block size-full cursor-zoom-in rounded-[14px] bg-placeholder text-left"
    >
      {/* While open, the tile's place stays empty: the card is in the viewer. */}
      {!expanded && (
        <m.span
          layoutId={cardId(item)}
          transition={CARD_SPRING}
          className="absolute inset-0 overflow-hidden"
          style={{ borderRadius: 14 }}
        >
          <ParallaxImage strength={7}>
            <Image
              src={item.src}
              alt=""
              fill
              sizes="(min-width: 861px) 66vw, 100vw"
              className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105 motion-reduce:group-hover:scale-100"
              style={{ objectPosition: item.position }}
            />
          </ParallaxImage>
          <span className="shade-caption absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 px-2.5 pt-7 pb-2.5 sm:px-4 sm:pt-10 sm:pb-3.5">
            <span className="rounded-full bg-white/92 px-2.5 py-[3px] text-[11.5px] font-semibold text-[var(--brand-primary)]">
              {item.album}
            </span>
            <span className="text-[13px] leading-[1.3] font-semibold text-white sm:text-[15px]">{item.title}</span>
          </span>
          <span
            aria-hidden
            className="absolute top-3 right-3 hidden size-9 scale-[.85] place-items-center rounded-full bg-white text-[var(--brand-primary)] opacity-0 transition-[opacity,scale] duration-250 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 sm:grid"
          >
            <Maximize2 className="size-4" />
          </span>
        </m.span>
      )}
    </button>
  )
}
