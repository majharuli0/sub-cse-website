import api, { type ApiError } from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toCourse, type ApiProgram } from "@/api/program-adapter"
import { getCourse } from "@/features/courses/data"

/** Published, complete CMS programs take over; the three unfinished programs keep their demos. */
export async function getCourseDetails(slug: string) {
  const demo = getCourse(slug)
  try {
    const res = await api.get<{ data: ApiProgram }>(ENDPOINTS.COURSE_DETAILS(slug))
    if (demo && slug !== "bsc-in-cse" && (!res.data.data.page || !res.data.data.curriculum)) return demo
    return toCourse(res.data.data)
  } catch (error) {
    if (demo && slug !== "bsc-in-cse" && (error as ApiError).status === 404) return demo
    throw error
  }
}

export async function getProgramCards() {
  const { programs: demos } = await import("@/features/home/data/programs")
  const merged = new Map(demos.map((card) => [card.href, card]))
  const records: ApiProgram[] = []
  for (let page = 1; ; page++) {
    const list = await api.get<{ data: { slug: string }[]; meta: { pagination: { last_page: number } } }>(
      "/v1/programs",
      { params: { page, per_page: 100 } }
    )
    records.push(
      ...(await Promise.all(
        list.data.data.map(
          async ({ slug }) => (await api.get<{ data: ApiProgram }>(ENDPOINTS.COURSE_DETAILS(slug))).data.data
        )
      ))
    )
    if (page >= list.data.meta.pagination.last_page) break
  }
  for (const data of records) {
    if (!data.page || !data.curriculum) continue
    const course = toCourse(data)
    const level = data.extra.program_level === "pg" ? "pg" : data.extra.program_level === "short" ? "short" : "ug"
    const template =
      data.page.labels?.card_meta ??
      (level === "short" ? "{duration}, {sessions} {class_plural}" : course.copy!.card_meta!)
    const values: Record<string, string> = {
      duration: data.program.duration,
      credits: data.program.total_credits == null ? "" : String(Number(data.program.total_credits)),
      sessions: String(data.curriculum.sessions?.length ?? 0),
      class_plural: course.copy?.class_plural ?? "classes",
      credit_plural: course.copy?.credit_plural ?? "credits",
    }
    merged.set(`/courses/${course.slug}`, {
      title: course.title,
      href: `/courses/${course.slug}`,
      image: course.image,
      level,
      levelLabel: course.level,
      meta: template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match),
    })
  }
  return [...merged.values()]
}
