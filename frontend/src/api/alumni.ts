import api, { type ApiError } from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import type { Alumnus, FilterOption } from "@/features/people/types"

type ApiAlumnus = {
  content: {
    slug: string
    name: string
    position: string | null
    employer: string | null
    country: string | null
    batch: string | null
  }
  extra: { media?: { employer_logo: { url: string } | null } }
}

type Selection = { content: { type: string; slug: string } }
type Page<T> = { data: T[]; meta: { pagination: { last_page: number } } }

/** Follow pagination for both the directory and the CMS's ordered homepage selections. */
async function allPages<T>(endpoint: string): Promise<T[]> {
  const items: T[] = []
  for (let page = 1; ; page++) {
    const response = await api.get<Page<T>>(endpoint, { params: { page, per_page: 100 } })
    items.push(...response.data.data)
    if (page >= response.data.meta.pagination.last_page) return items
  }
}

function toAlumnus({ content, extra }: ApiAlumnus): Alumnus {
  const words = content.name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter((word) => word && !/^(professor|prof\.?|dr\.?|md\.?|engr\.?|ph\.?d\.?)$/i.test(word))
  const initials = (words.length > 1 ? [words[0], words.at(-1)!] : words).map((word) => word[0].toUpperCase()).join("")

  return {
    id: content.slug,
    name: content.name,
    initials,
    role: content.position?.trim() ?? "",
    company: content.employer?.trim() ?? "",
    location: content.country?.trim() ?? "",
    batch: content.batch?.trim().replace(/\s+batch$/i, "") ?? "",
    logo: extra.media?.employer_logo?.url,
  }
}

/** Only published, consent-approved alumni are returned by this public endpoint. */
export async function getAlumni() {
  const alumni = (await allPages<ApiAlumnus>(ENDPOINTS.ALUMNI)).map(toAlumnus)
  const countries: FilterOption[] = [...new Set(alumni.map((person) => person.location).filter(Boolean))].map(
    (country) => ({ value: country, label: country })
  )
  return { alumni, countries }
}

/** Resolve selections against the public directory; unavailable alumni never reappear here. */
export async function getHomeAlumni(alumni: Alumnus[]): Promise<Alumnus[]> {
  try {
    const selections = await allPages<Selection>(ENDPOINTS.HOME_ALUMNI)
    const bySlug = new Map(alumni.map((person) => [person.id, person]))
    const seen = new Set<string>()
    return selections.flatMap(({ content }) => {
      const person = content.type === "alumni" ? bySlug.get(content.slug) : undefined
      if (!person || seen.has(person.id)) return []
      seen.add(person.id)
      return [person]
    })
  } catch (error) {
    // An unpublished/missing home page or hidden section has no public carousel.
    if ((error as ApiError).status === 404) return []
    throw error
  }
}
