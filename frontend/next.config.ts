import type { NextConfig } from "next"
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants"
import { apiCacheLife } from "./src/config/api-cache"

// Hosts allowed for next/image: the API host (over its own protocol, so http://localhost works in
// dev) plus any CDN listed in IMAGE_HOSTS (comma-separated, https).
const apiUrl = process.env.NEXT_PUBLIC_API_URL ? new URL(process.env.NEXT_PUBLIC_API_URL) : null
const imagePatterns = [
  ...(apiUrl
    ? [{ protocol: apiUrl.protocol === "http:" ? ("http" as const) : ("https" as const), hostname: apiUrl.hostname }]
    : []),
  ...(process.env.IMAGE_HOSTS?.split(",") ?? [])
    .map((host) => host.trim())
    .filter(Boolean)
    .map((hostname) => ({ protocol: "https" as const, hostname })),
]

const nextConfig: NextConfig = {
  // Dev only: let phones/other computers on the local network load the dev server
  // (e.g. http://192.168.1.20:3000). Without this, Next blocks the page's JS when
  // opened by IP, so nothing is interactive and animated content stays invisible.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
  cacheComponents: true,
  cacheLife: {
    api: apiCacheLife(),
  },
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imagePatterns,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  env: {
    // The site's own address (SEO tags, sitemap). On Netlify, builds get it as URL when it isn't set.
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "",
  },
}

export default function config(phase: string): NextConfig {
  // A production build without the API would quietly ship the static placeholder content.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.NEXT_PUBLIC_API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not set: production builds need the Laravel API URL (see netlify.toml).")
  }
  // `next dev` against a local Laravel: allow its photos (localhost). Never in production builds.
  if (phase === PHASE_DEVELOPMENT_SERVER && apiUrl && ["localhost", "127.0.0.1"].includes(apiUrl.hostname)) {
    return { ...nextConfig, images: { ...nextConfig.images, dangerouslyAllowLocalIP: true } }
  }
  return nextConfig
}
