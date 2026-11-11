"use client"

import { useState } from "react"
import { AnimatePresence } from "motion/react"

import { PhotoPlaceholder } from "@/components/shared/photo-placeholder"
import { SectionHeader } from "@/components/shared/section"
import { Button } from "@/components/ui/button"
import { useGalleryFilter } from "@/features/about/components/gallery-filter"
import type { Album } from "@/features/about/gallery"
import { GalleryCell, GalleryTile, Lightbox, type Viewer } from "@/features/home/components/gallery-browser"
import type { GalleryItem } from "@/features/home/types"
import { cn } from "@/lib/utils"

type Slot = { key: string; album: string; title: string; photo?: GalleryItem }

/** Phones: a photo this wide (width / height), or with a title this long, gets the whole row. */
const WIDE_RATIO = 1.8
const LONG_TITLE = 32
/** Photos per page: shown at first, and added by each "Load more photos". */
const PAGE = 12

/**
 * Which tiles span the full row on phones. The rest sit two per row; if that leaves one
 * on its own at the end, it spans the row too. The large first tile is left out.
 */
function phoneWide(slots: Slot[], featured: boolean) {
  const wide = slots.map(
    ({ photo, title }, i) =>
      !(featured && i === 0) && !!photo && (photo.width / photo.height >= WIDE_RATIO || title.length > LONG_TITLE)
  )
  const halves = slots.map((_, i) => i).filter((i) => !wide[i] && !(featured && i === 0))
  const last = halves.at(-1)
  if (halves.length % 2 === 1 && last !== undefined) wide[last] = true
  return wide
}

/**
 * Every photo grouped by album, each album's missing photos last.
 * The first tile is large while all albums are shown.
 */
export function GalleryGrid({ albums, note }: { albums: Album[]; note?: string }) {
  const { album, setAlbum } = useGalleryFilter()
  const [viewer, setViewer] = useState<Viewer | null>(null)
  // How many tiles show, per album: PAGE at first, PAGE more per "Load more photos".
  const [paging, setPaging] = useState({ album, count: PAGE })
  const count = paging.album === album ? paging.count : PAGE

  const slots: Slot[] = albums.flatMap(({ name, photos, placeholders }) => [
    ...photos.map((photo) => ({ key: `${name}:${photo.src}`, album: name, title: photo.title, photo })),
    ...placeholders.map((title) => ({ key: `${name}:${title}`, album: name, title })),
  ])
  const matching = slots.filter((slot) => album === "all" || slot.album === album)
  const shown = matching.slice(0, count)
  // The viewer browses every photo in the album, not only the tiles loaded so far.
  const photos = matching.flatMap((slot) => (slot.photo ? [slot.photo] : []))
  const featured = album === "all"
  const wide = phoneWide(shown, featured)

  return (
    <>
      <SectionHeader
        title={featured ? "All photos" : album}
        subtitle={featured ? "Pick an album above." : "Photos from this album."}
        actions={
          // The album cards are the filter; this is the way back once they've scrolled away.
          !featured && (
            <button
              type="button"
              onClick={() => setAlbum("all")}
              className="font-semibold text-heading underline underline-offset-4 transition-colors hover:text-brand-ink"
            >
              Show all photos
            </button>
          )
        }
      />

      {shown.length === 0 ? (
        <p className="text-muted-foreground">No photos in this album yet.</p>
      ) : (
        // Dense flow lets a half tile move up into the gap a full-row tile leaves on phones.
        <ul className="grid auto-rows-[160px] grid-cols-2 gap-2.5 max-sm:grid-flow-row-dense sm:auto-rows-[190px] sm:gap-3.5 lg:auto-rows-[240px] lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map(({ key, album: tag, title, photo }, i) => (
              <GalleryCell
                key={key}
                delay={(i % 6) * 0.08}
                className={cn(featured && i === 0 && "col-span-2 row-span-2", wide[i] && "max-sm:col-span-2")}
              >
                {photo ? (
                  <GalleryTile
                    item={photo}
                    caption={{ tag, title }}
                    radius={14}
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
      )}
      {matching.length > PAGE && (
        <div className="mt-7 flex flex-col items-center gap-3">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {shown.length} of {matching.length} photos
          </p>
          {shown.length < matching.length && (
            <Button
              type="button"
              variant="outline"
              size="brand"
              onClick={() => setPaging({ album, count: count + PAGE })}
              className="border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"
            >
              Load more photos
            </Button>
          )}
        </div>
      )}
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
