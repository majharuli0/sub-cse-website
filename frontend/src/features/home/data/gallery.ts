import type { GalleryCategory, GalleryItem } from "@/features/home/types"

export const galleryFilters: { value: "all" | GalleryCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Events", label: "Events" },
  { value: "Academics", label: "Academics" },
  { value: "Campus life", label: "Campus life" },
]

/**
 * Photos on the home page and /gallery. Order matters: the first 7 fill the home bento
 * layout (b1–b7). `category` filters the home section, `album` groups the gallery page.
 */
export const galleryItems: GalleryItem[] = [
  {
    src: "/images/hero-celebration.jpg",
    width: 1920,
    height: 1280,
    alt: "",
    title: "CSE Tech Carnival on the main field",
    album: "Tech Carnival",
    category: "Events",
  },
  {
    src: "/images/lab.jpg",
    width: 1024,
    height: 600,
    alt: "",
    title: "Faculty and students in the computer lab",
    album: "Classes and labs",
    category: "Academics",
  },
  {
    src: "/images/project-showcase.jpg",
    width: 1920,
    height: 1280,
    alt: "",
    title: "Project showcase with faculty",
    album: "Innovation and projects",
    category: "Academics",
    position: "60% 30%",
  },
  {
    src: "/images/tech-carnival-colors.jpg",
    width: 1200,
    height: 800,
    alt: "",
    title: "Colors at the Tech Carnival",
    album: "Tech Carnival",
    category: "Events",
    position: "45% 65%",
  },
  {
    src: "/images/friends.jpg",
    width: 1200,
    height: 800,
    alt: "",
    title: "Friends on campus",
    album: "Campus life",
    category: "Campus life",
  },
  {
    src: "/images/campus.jpg",
    width: 1920,
    height: 950,
    alt: "",
    title: "SUB campus, Kanchan",
    album: "Campus life",
    category: "Campus life",
  },
  {
    src: "/images/innovation-hub.jpg",
    width: 512,
    height: 267,
    alt: "",
    title: "SUB booth at Innovation Hub 2026",
    album: "Innovation and projects",
    category: "Events",
  },
]
