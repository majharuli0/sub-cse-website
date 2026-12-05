import type { MetadataRoute } from "next"

import { aboutLinks, links, peopleLinks, researchLinks, siteConfig, updateLinks } from "@/config/site"
import { courses } from "@/features/courses/data"

import { areaPath } from "@/features/research/components/area-card"
import { labPath } from "@/features/research/data/labs"
import { storyPath } from "@/features/updates/components/news-card"
import { getCachedFaculty, getCachedNews, getCachedResearchAreas, getCachedResearchLabs } from "@/api/cached"
import { absoluteUrl } from "@/lib/seo/json-ld"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ stories }, { members }, areas, labs] = await Promise.all([
    getCachedNews(),
    getCachedFaculty(),
    getCachedResearchAreas(),
    getCachedResearchLabs(),
  ])

  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl(links.admission), changeFrequency: "monthly", priority: 0.9 },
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
    ...members.map((member) => ({
      url: absoluteUrl(`${peopleLinks.faculty}/${member.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...Object.values(researchLinks).map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...labs.map((lab) => ({
      url: absoluteUrl(labPath(lab)),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...areas.map((area) => ({
      url: absoluteUrl(areaPath(area)),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...Object.values(updateLinks).map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...stories.map((story) => ({
      url: absoluteUrl(storyPath(story)),
      ...(story.date && { lastModified: story.date }),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ]
}
