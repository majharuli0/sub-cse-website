import type { GalleryPage } from "@/features/about/types"

// The albums and photos come from Laravel (see api/gallery.ts); the albums below and the photos in
// features/home/data/gallery.ts only show if Laravel can't be reached. The intro is static.
export const galleryPage: GalleryPage = {
  intro: {
    eyebrow: "Gallery",
    title: "Life at CSE, in pictures",
    summary: "Moments from classes, contests, fairs and campus life.",
  },
  // Display order. Covers default to each album's first photo.
  albums: [
    { name: "Tech Carnival" },
    { name: "Classes and labs" },
    { name: "Innovation and projects" },
    { name: "Campus life" },
  ],
  placeholders: [],
}
