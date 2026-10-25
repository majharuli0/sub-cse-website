import type { MetadataRoute } from "next"

import { aboutLinks, peopleLinks, siteConfig } from "@/config/site"
import { courses } from "@/features/courses/data"
import { facultyPage } from "@/features/people/data/faculty"
import { absoluteUrl } from "@/lib/seo/json-ld"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...[...Object.values(aboutLinks), ...Object.values(peopleLinks)].map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...courses.map((course) => ({
      url: absoluteUrl(`/courses/${course.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...facultyPage.members.map((member) => ({
      url: absoluteUrl(`${peopleLinks.faculty}/${member.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ]
}
