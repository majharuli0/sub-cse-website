import api from "@/api/axios"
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
  extra: {
    show_on_home?: boolean | null
    home_order?: number | null
    media?: { employer_logo: { url: string } | null }
  }
}

type Page<T> = { data: T[]; meta: { pagination: { last_page: number } } }

/** Follow pagination through the whole alumni directory. */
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

/**
 * Only published, consent-approved alumni are returned by this public endpoint. `home` is the
 * homepage carousel: the alumni the CMS marks "show on home page", in their home order.
 */
export async function getAlumni() {
  const records = await allPages<ApiAlumnus>(ENDPOINTS.ALUMNI)
  const alumni = records.map(toAlumnus)
  const countries: FilterOption[] = [...new Set(alumni.map((person) => person.location).filter(Boolean))].map(
    (country) => ({ value: country, label: country })
  )
  const home = records
    .map((record, index) => ({ record, person: alumni[index] }))
    .filter(({ record }) => record.extra.show_on_home)
    .sort((a, b) => (a.record.extra.home_order ?? 0) - (b.record.extra.home_order ?? 0))
    .map(({ person }) => person)
  return { alumni, countries, home }
}
