import type { NextConfig } from "next"

// Hosts allowed for next/image: the API host plus any CDN listed in IMAGE_HOSTS (comma-separated).
const imageHosts = [
  process.env.NEXT_PUBLIC_API_URL && new URL(process.env.NEXT_PUBLIC_API_URL).hostname,
  ...(process.env.IMAGE_HOSTS?.split(",") ?? []),
]
  .map((host) => host && host.trim())
  .filter((host): host is string => Boolean(host))

const nextConfig: NextConfig = {
  // Dev only: let phones/other computers on the local network load the dev server
  // (e.g. http://192.168.1.20:3000). Without this, Next blocks the page's JS when
  // opened by IP, so nothing is interactive and animated content stays invisible.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageHosts.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
