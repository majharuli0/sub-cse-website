import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { facultyMemberId } from "@/api/people"
import { toPlainText } from "@/api/plain-text"
import type { SpecializationIcon, Tone } from "@/features/courses/types"
import { researchAreasPage } from "@/features/research/data/areas"
import { projectsPage } from "@/features/research/data/projects"
import type { ResearchArea, StudentProject } from "@/features/research/types"

type ApiArea = {
  slug: string
  name: string
  short_name: string | null
  summary: string | null
  icon_key: SpecializationIcon | null
  tone_key: Tone | null
  topics: string[]
  faculty: { id: number; slug: string; name: string; external_profile_url: string | null }[]
  papers: { title: string; year: number | null; authors: string | null }[]
}

type ApiProject = {
  slug: string
  title: string
  project_type: string
  year: string | null
  team: string | null
  supervisor: string | null
  presented_at: string | null
  summary: string | null
  areas: string[]
  links: { label: string; url: string }[]
}

/**
 * The Research page's areas. An area the CMS has not linked to faculty or papers yet keeps the ones the page
 * listed for it; with no areas switched on at all, the page keeps its own list.
 */
export function toResearchAreas(areas: ApiArea[]): ResearchArea[] {
  if (areas.length === 0) return researchAreasPage.areas
  return areas.map((area) => {
    const known = researchAreasPage.areas.find((item) => item.slug === area.slug)
    const faculty = area.faculty.map((member) => facultyMemberId(member.id, member.external_profile_url))
    const papers = area.papers.map((paper) => ({
      title: paper.title,
      authors: [paper.authors, paper.year].filter(Boolean).join(", "),
    }))
    return {
      slug: area.slug,
      name: area.name,
      shortName: area.short_name ?? undefined,
      summary: area.summary ?? known?.summary ?? "",
      topics: area.topics.length ? area.topics : (known?.topics ?? []),
      icon: area.icon_key ?? known?.icon ?? "data",
      tone: area.tone_key ?? known?.tone ?? "primary",
      faculty: faculty.length ? faculty : (known?.faculty ?? []),
      papers: papers.length ? papers : (known?.papers ?? []),
    }
  })
}

/** Student projects, newest first; with none published, the page keeps its own list. */
export function toStudentProjects(projects: ApiProject[]): StudentProject[] {
  if (projects.length === 0) return projectsPage.projects
  return projects.map((project) => ({
    id: project.slug,
    type: project.project_type,
    area: project.areas[0] ?? "",
    year: project.year ?? "",
    title: project.title,
    summary: toPlainText(project.summary) ?? "",
    team: project.team ?? "",
    supervisor: project.supervisor ?? "",
    presentedAt: project.presented_at ?? undefined,
    links: project.links.map((link) => ({ label: link.label, href: link.url })),
  }))
}

export async function getResearchAreas(): Promise<ResearchArea[]> {
  const response = await api.get<{ data: ApiArea[] }>(ENDPOINTS.RESEARCH_AREAS)
  return toResearchAreas(response.data.data)
}

type Page<T> = { data: T[]; meta: { pagination: { last_page: number } } }

export async function getStudentProjects(): Promise<StudentProject[]> {
  const projects: ApiProject[] = []
  for (let page = 1; ; page++) {
    const response = await api.get<Page<ApiProject>>(ENDPOINTS.PROJECTS, { params: { page, per_page: 50 } })
    projects.push(...response.data.data)
    if (page >= response.data.meta.pagination.last_page) return toStudentProjects(projects)
  }
}
