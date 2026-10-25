import type { GalleryPage } from "@/features/about/types"

// Static content until the Laravel endpoint exists; it should return this same GalleryPage shape.
// The photos themselves are shared with the home page: features/home/data/gallery.ts.
export const galleryPage: GalleryPage = {
  intro: {
    eyebrow: "Gallery",
    title: "Life at CSE, in pictures",
    summary: "Moments from classes, contests, fairs and campus life.",
  },
  albums: [
    { name: "Tech Carnival", cover: { src: "/images/hero-celebration.jpg", alt: "" } },
    { name: "Classes and labs", cover: { src: "/images/lab.jpg", alt: "" } },
    { name: "Innovation and projects", cover: { src: "/images/project-showcase.jpg", alt: "", position: "60% 30%" } },
    { name: "Campus life", cover: { src: "/images/friends.jpg", alt: "" } },
    { name: "IUPC 2026" },
  ],
  placeholders: [
    { album: "Classes and labs", title: "Lab class in session" },
    { album: "IUPC 2026", title: "IUPC 2026 contest floor" },
    { album: "IUPC 2026", title: "IUPC 2026 prize giving" },
  ],
  note: "To add photos, send them with an album name and a one line caption.",
}
