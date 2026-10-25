"use client"

import { createContext, use, useState } from "react"

/** "all" or an album name. */
type GalleryFilter = { album: string; setAlbum: (album: string) => void }

const GalleryFilterContext = createContext<GalleryFilter | null>(null)

/** Shares the chosen album between the album cards in the hero and the photo grid below. */
export function GalleryFilterProvider({ children }: { children: React.ReactNode }) {
  const [album, setAlbum] = useState("all")
  return <GalleryFilterContext value={{ album, setAlbum }}>{children}</GalleryFilterContext>
}

export function useGalleryFilter() {
  const filter = use(GalleryFilterContext)
  if (!filter) throw new Error("useGalleryFilter must be used inside <GalleryFilterProvider>")
  return filter
}
