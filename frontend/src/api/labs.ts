import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import type { Tone } from "@/features/courses/types"
import { publicationCategoryOf, type FacultyMember } from "@/features/people/types"
import { labIcons } from "@/features/research/lab-icons"
import type { LabIcon, LabResource, ResearchLab } from "@/features/research/types"

type ApiPerson = { id: number; slug: string | null; name: string; email?: string | null }
type ApiLab = {
  slug: string
  title: string
  tagline: string | null
  summary: string | null
  open_to_new: boolean
  icon: string | null
  theme_tone: string | null
  themes: string[]
  established_year: number | null
  head_interests: string | null
  scholar_url: string | null
  updated_at: string | null
  cover_image: { url: string; alt_text: string | null } | null
  head: ApiPerson | null
  about: {
    description: string | null
    mission: string | null
    vision: string | null
    approach: string | null
    pillars: { title?: string; description?: string; icon?: string }[]
  }
  team: {
    faculty: ApiPerson[]
    students: { name: string; batch: string; category: string }[]
    alumni: { name?: string; role?: string; period?: string; current_organization?: string }[]
  }
  projects: {
    title: string
    project_stage: string | null
    summary: string | null
    team: { name: string }[]
    sdg_numbers: number[]
    repository_url: string | null
    demo_url: string | null
  }[]
  publications: {
    title: string
    venue: string | null
    publication_year: number | null
    publication_type: string | null
    citation: string | null
    quartile: string | null
    indexing: string | null
    doi: string | null
    external_url: string | null
    sdg_numbers: number[]
    authors: { name: string }[]
  }[]
  resources: { title: string; type: string | null; description: string | null; file_url: string | null }[]
  contact: { room: string | null; email: string | null; schedule: string | null } | null
}

const TONES: Tone[] = ["primary", "brand", "warm", "indigo", "blue", "amber", "purple", "cyan", "pink", "slate"]
const isIcon = (key: string | null | undefined): key is LabIcon => !!key && key in labIcons
const plain = (html: string | null | undefined) => toPlainText(html) ?? ""
const stage: Record<string, string> = {
  planned: "Planned",
  ongoing: "Ongoing",
  completed: "Completed",
  on_hold: "On hold",
}
const resourceType = (type: string | null): LabResource["type"] =>
  type === "dataset"
    ? "Dataset"
    : type === "code" || type === "software"
      ? "Code"
      : type === "equipment"
        ? "Equipment"
        : "Guide"
const resourceIcon: Record<LabResource["type"], LabIcon> = {
  Dataset: "database",
  Code: "code",
  Equipment: "chip",
  Guide: "book",
}

/** A lab from the CMS in the page's shape. Faculty are matched to the faculty list by their profile slug. */
export function toResearchLab(lab: ApiLab, members: FacultyMember[]): ResearchLab {
  const memberId = (person: ApiPerson | null) => members.find((member) => member.slug === person?.slug)?.id
  const headId = memberId(lab.head)
  return {
    slug: lab.slug,
    name: lab.title,
    summary: lab.tagline ?? lab.summary ?? "",
    themes: lab.themes,
    icon: isIcon(lab.icon) ? lab.icon : "layers",
    tone: TONES.find((tone) => tone === lab.theme_tone) ?? "primary",
    cover: lab.cover_image ? { src: lab.cover_image.url, alt: lab.cover_image.alt_text ?? lab.title } : undefined,
    recruiting: lab.open_to_new,
    established: lab.established_year ? String(lab.established_year) : "",
    room: lab.contact?.room ?? "",
    email: lab.contact?.email ?? lab.head?.email ?? "",
    hours: lab.contact?.schedule ?? "",
    updated: lab.updated_at
      ? new Date(lab.updated_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" })
      : "",
    overview: plain(lab.about.description),
    mission: plain(lab.about.mission),
    vision: plain(lab.about.vision),
    approach: plain(lab.about.approach),
    head: headId ?? -1,
    headInterests: lab.head_interests ?? "",
    faculty: lab.team.faculty
      .filter((person) => person.slug !== lab.head?.slug)
      .flatMap((person) => memberId(person) ?? []),
    students: lab.team.students.map((student) => ({
      name: student.name,
      meta: [student.category, student.batch].filter(Boolean).join(", "),
    })),
    alumni: lab.team.alumni.map((person) => ({
      name: person.name ?? "",
      meta: [person.role, person.period].filter(Boolean).join(", "),
      now: person.current_organization,
    })),
    areas: lab.about.pillars.map((pillar) => ({
      title: pillar.title ?? "",
      text: pillar.description ?? "",
      icon: isIcon(pillar.icon) ? pillar.icon : "layers",
    })),
    projects: lab.projects.map((project) => {
      const href = project.repository_url ?? project.demo_url
      return {
        status: stage[project.project_stage ?? ""] ?? "Ongoing",
        title: project.title,
        summary: plain(project.summary),
        team: project.team.map((person) => person.name).join(", "),
        link: href ? { label: project.repository_url ? "Code" : "Demo", href } : undefined,
        sdgs: project.sdg_numbers,
      }
    }),
    papers: lab.publications.map((paper) => ({
      title: paper.title,
      reference: plain(paper.citation) || undefined,
      type: publicationCategoryOf(paper.publication_type),
      cite: [paper.authors.map((author) => author.name).join(", "), paper.venue, paper.publication_year]
        .filter(Boolean)
        .join(". "),
      category: [paper.quartile, paper.indexing].filter(Boolean).join(" · "),
      link: paper.external_url ?? (paper.doi ? `https://doi.org/${paper.doi}` : undefined),
      sdgs: paper.sdg_numbers,
    })),
    resources: lab.resources.map((resource) => {
      const type = resourceType(resource.type)
      return {
        type,
        icon: resourceIcon[type],
        title: resource.title,
        text: plain(resource.description),
        action: { label: "Open", href: resource.file_url ?? "#lab-contact" },
      }
    }),
    scholar: lab.scholar_url ?? undefined,
  }
}

type Page<T> = { data: T[]; meta: { pagination: { last_page: number } } }

/** The published labs, each read in full. None published means no labs: sample labs are never shown. */
export async function getResearchLabs(members: FacultyMember[]): Promise<ResearchLab[]> {
  const slugs: string[] = []
  for (let page = 1; ; page++) {
    const response = await api.get<Page<{ slug: string }>>(ENDPOINTS.LABS, { params: { page, per_page: 50 } })
    slugs.push(...response.data.data.map((lab) => lab.slug))
    if (page >= response.data.meta.pagination.last_page) break
  }
  const labs = await Promise.all(
    slugs.map((slug) => api.get<{ data: ApiLab }>(ENDPOINTS.LAB(slug)).then((response) => response.data.data))
  )
  return labs.map((lab) => toResearchLab(lab, members))
}
