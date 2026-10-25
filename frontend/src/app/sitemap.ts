import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"
import { courses } from "@/features/courses/data"
import { absoluteUrl } from "@/lib/seo/json-ld"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...courses.map((course) => ({
      url: absoluteUrl(`/courses/${course.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ]
}
