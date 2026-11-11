"use client"

import { useState } from "react"
import { AnimatePresence } from "motion/react"

import { GalleryTile, Lightbox, type Viewer } from "@/features/home/components/gallery-browser"
import type { GalleryItem } from "@/features/home/types"
import type { NewsStoryDetails } from "@/features/updates/types"
import { cn } from "@/lib/utils"

type StoryGalleryProps = {
  photos: NonNullable<NewsStoryDetails["gallery"]>
  /** Shown above each photo's caption in the viewer (the story's category). */
  tag: string
  className?: string
}

/** A story's extra photos. Each opens large in the site's photo viewer (the gallery page's). */
export function StoryGallery({ photos, tag, className }: StoryGalleryProps) {
  const [viewer, setViewer] = useState<Viewer | null>(null)
  // The viewer sizes each photo by its shape; 4:3 when the CMS didn't record one.
  const items: GalleryItem[] = photos.map((photo) => ({
    ...photo,
    title: photo.alt,
    category: "Events",
    album: tag,
    width: photo.width ?? 4,
    height: photo.height ?? 3,
  }))

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", className)}>
        {items.map((item, i) => {
          // On phones (2 per row) an odd last photo takes the whole row.
          const wide = items.length % 2 === 1 && i === items.length - 1
          return (
            <li
              key={`${i}-${item.src}`}
              className={cn("relative aspect-[4/3] min-w-0", wide && "max-sm:col-span-2 max-sm:aspect-[8/3]")}
            >
              <GalleryTile
                item={item}
                radius={8}
                expanded={viewer !== null && viewer.origin === i}
                onOpen={() => setViewer({ origin: i, current: i })}
              />
            </li>
          )
        })}
      </ul>

      <AnimatePresence>
        {viewer && items[viewer.current] && (
          <Lightbox
            items={items}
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
