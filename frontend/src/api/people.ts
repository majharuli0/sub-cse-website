import api, { type ApiError } from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { staticPublications } from "@/features/people/data/faculty-profiles"
import type {
  FacultyGroup,
  FacultyMember,
  FacultyProfile,
  FilterOption,
  ProfileLink,
  Publication,
  StaffMember,
} from "@/features/people/types"
import { publicationCategoryOf } from "@/features/people/types"

type ApiGroup = {
  person_type: string
  group_key: string
  label: string
  badge_title: string | null
  sort_order: number
}

/** One person from GET /v1/website/people or /v1/website/people/{slug} (only the fields the site reads). */
type ApiPerson = {
  content: {
    id: number
    slug: string
    name: string
    designation: string | null
    office: string | null
    email: string | null
    phone: string | null
    profile_media: { url: string; alt_text: string | null } | null
    /** The profile only: */
    biography?: string | null
    educations?: { degree: string; institution: string; field_of_study: string | null; year: number | null }[]
    experiences?: {
      position: string
      organization: string
      starts_on: string | null
      ends_on: string | null
      is_current: boolean
    }[]
    publications?: {
      title: string
      publication_type?: string | null
      citation?: string | null
      authors?: string[]
      venue: string | null
      volume?: string | null
      publication_year: number | null
      doi: string | null
      external_url: string | null
    }[]
    links?: { link_type: string; label: string | null; url: string }[]
  }
  extra: {
    profile_tag: string | null
    current_position: string | null
    external_profile_url: string | null
    group: { group_key: string } | null
    /** The profile only (empty in the list): published research areas. */
    research_areas?: { name: string }[]
    research_summary?: string | null
    office_hours?: string | null
  }
  /** The profile only: free-text experience lines. */
  experience_descriptions?: { description: string | null }[]
}

/** Members added in the CMS without a sub.ac.bd profile get ids from here up, so they never clash. */
const CMS_ONLY_ID = 1_000_000

/** The sub.ac.bd profile id, from "https://sub.ac.bd/faculty/44". */
function subId(url: string | null) {
  const match = url?.match(/sub\.ac\.bd\/faculty\/(\d+)/)
  return match ? Number(match[1]) : undefined
}

/** A faculty member's id on the website's faculty list (FacultyMember.id), from their CMS id and profile link. */
export const facultyMemberId = (cmsId: number, profileUrl: string | null) => subId(profileUrl) ?? CMS_ONLY_ID + cmsId

/** "Dr. Md. Shohidul Islam" → "SI": first and last name, without titles. */
function initialsOf(name: string) {
  const words = name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter((word) => word && !/^(professor|prof\.?|dr\.?|md\.?|engr\.?|phd)$/i.test(word))
  const letters = words.length > 1 ? [words[0], words.at(-1)!] : words
  return letters.map((word) => word[0].toUpperCase()).join("")
}

/** Text from the CMS, trimmed; undefined when empty. */
const text = (value: string | null | undefined) => value?.trim() || undefined

function toMember({ content, extra }: ApiPerson): FacultyMember {
  return {
    id: facultyMemberId(content.id, extra.external_profile_url),
    profileUrl: text(extra.external_profile_url),
    name: content.name,
    slug: content.slug,
    initials: initialsOf(content.name),
    group: extra.group?.group_key ?? "",
    role: content.designation ?? "",
    tag: extra.profile_tag ?? "",
    photo: content.profile_media
      ? { src: content.profile_media.url, alt: content.profile_media.alt_text || content.name }
      : undefined,
  }
}

/** The faculty in the CMS's order, with the role groups (in order) for the filter and badges. */
export async function getFaculty() {
  const [people, groups] = await peopleOfType("faculty")
  return {
    members: people.map(toMember),
    groups: groups.map((group): FacultyGroup => ({
      key: group.group_key,
      label: group.label,
      title: text(group.badge_title),
    })),
  }
}

/** Everyone of one type (CMS order) and that type's groups (in order). */
async function peopleOfType(type: "faculty" | "staff") {
  const [people, groups] = await Promise.all([
    api.get<{ data: ApiPerson[] }>(ENDPOINTS.PEOPLE, { params: { type, per_page: 100 } }),
    api.get<{ data: ApiGroup[] }>(ENDPOINTS.PEOPLE_GROUPS),
  ])
  return [
    people.data.data,
    groups.data.data.filter((group) => group.person_type === type).sort((a, b) => a.sort_order - b.sort_order),
  ] as const
}

/**
 * The staff in the CMS's order, with their teams for the filter. A card shows the photo, name,
 * designation and scope: the CMS's profile tag, else the team ("Department office").
 */
export async function getStaff() {
  const [people, groups] = await peopleOfType("staff")
  const teamOf = (key: string | undefined) => groups.find((group) => group.group_key === key)
  return {
    members: people.map(({ content, extra }): StaffMember => ({
      id: String(content.id),
      name: content.name,
      initials: initialsOf(content.name),
      team: extra.group?.group_key ?? "",
      role: content.designation ?? "",
      tag: text(extra.profile_tag) ?? teamOf(extra.group?.group_key)?.label ?? "",
      photo: content.profile_media
        ? { src: content.profile_media.url, alt: content.profile_media.alt_text || content.name }
        : undefined,
    })),
    teams: groups.map((group): FilterOption => ({ value: group.group_key, label: group.label })),
  }
}

const list = <T>(items: T[]) => (items.length > 0 ? items : undefined)

/** Readable names for link types without a label in the CMS ("google_scholar" → "Google Scholar"). */
const LINK_NAMES: Record<string, string> = {
  website: "Website",
  linkedin: "LinkedIn",
  google_scholar: "Google Scholar",
  scholar: "Google Scholar",
  orcid: "ORCID",
  github: "GitHub",
  researchgate: "ResearchGate",
}

/** Only web links (http/https), so nothing else ends up in an href. */
function toLinks(links: NonNullable<ApiPerson["content"]["links"]>): ProfileLink[] {
  return links.flatMap((link) => {
    if (!/^https?:\/\//i.test(link.url)) return []
    const type = link.link_type
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, "_")
    const label = text(link.label) ?? LINK_NAMES[type] ?? link.link_type.replace(/[_-]+/g, " ")
    return [{ type, label, url: link.url }]
  })
}

/**
 * One member's profile; null when there is no such active member. Experience uses the CMS's
 * free-text lines when it has them, else "position, organization, years". Publications are the
 * member's papers from the Publications module, else the titles the site already had.
 */
export async function getFacultyProfile(slug: string): Promise<FacultyProfile | null> {
  try {
    const res = await api.get<{ data: ApiPerson }>(ENDPOINTS.PERSON(slug))
    const person = res.data.data
    const { content, extra } = person
    const member = toMember(person)

    const descriptions = (person.experience_descriptions ?? []).flatMap((item) => text(item.description) ?? [])
    const experience = descriptions.length
      ? descriptions
      : (content.experiences ?? []).map((item) => {
          const years = [item.starts_on?.slice(0, 4), item.is_current ? "present" : item.ends_on?.slice(0, 4)]
          return [item.position, item.organization, years.some(Boolean) ? years.filter(Boolean).join(" to ") : ""]
            .filter(Boolean)
            .join(", ")
        })
    const education = (content.educations ?? []).map((item) =>
      [item.field_of_study ? `${item.degree} in ${item.field_of_study}` : item.degree, item.institution, item.year]
        .filter(Boolean)
        .join(", ")
    )
    const publications = (content.publications ?? []).map((paper): Publication => ({
      title: paper.title,
      reference: toPlainText(paper.citation),
      category: publicationCategoryOf(paper.publication_type),
      authors: paper.authors?.length ? paper.authors : undefined,
      journal: text(paper.venue),
      volume: text(paper.volume),
      year: paper.publication_year ?? undefined,
      doi: text(paper.doi),
      url: text(paper.external_url),
    }))

    return {
      ...member,
      email: text(content.email),
      bio: toPlainText(content.biography),
      position: text(extra.current_position),
      experience: list(experience),
      education: list(education),
      research: list((extra.research_areas ?? []).map((area) => area.name)),
      interests: toPlainText(extra.research_summary),
      publications: list(publications) ?? staticPublications(member.id),
      office: text(content.office),
      phone: text(content.phone),
      officeHours: text(extra.office_hours),
      links: list(toLinks(content.links ?? [])),
    }
  } catch (error) {
    if ((error as ApiError).status === 404) return null
    throw error
  }
}
