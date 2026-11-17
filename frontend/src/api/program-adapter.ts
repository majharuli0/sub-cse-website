import { toPlainText } from "@/api/plain-text"
import { getCourse } from "@/features/courses/data"
import { programCopy, type ProgramCopy } from "@/features/courses/copy"
import { courseTypes, toneVar } from "@/features/courses/tones"
import type {
  Course,
  CourseBlockId,
  CourseType,
  CurriculumCourse,
  HighlightIcon,
  SpecializationIcon,
  Tone,
} from "@/features/courses/types"

type Amount = string | number | null
type Asset = {
  url: string
  alt_text?: string | null
  image_position?: string | null
  width?: number | null
  height?: number | null
}
type Link = { label: string; url: string }
type Item = {
  item_key?: string
  item_type: string
  label: string | null
  title: string | null
  subtitle?: string | null
  body: string | null
  display_value: string | null
  icon_key: string | null
  sort_order: number
  url?: string | null
  media?: { image?: Asset | null }
}
type Section = {
  section_key: string
  title: string | null
  subtitle: string | null
  note?: string | null
  nav_label: string | null
  sort_order?: number
  options?: Record<string, string | null>
  items: Item[]
}
type AcademicCourse = { code: string; title: string; credits?: Amount; course_type?: string; lab_mode?: string | null }
type Session = { title: string; session_no: number; contact_hours: Amount; session_type: string; sort_order: number }
type DisplayItem = {
  id: number
  entry_type: string
  slot_key: string | null
  code_label: string | null
  title: string | null
  amount: Amount
  course_type: string
  sort_order: number
  course: AcademicCourse | null
  session?: Session | null
}
type Presentation = Record<string, string | null>

export type ApiProgram = {
  program: {
    slug: string
    name: string
    degree_type: string
    duration: string
    total_credits: Amount
    intake_info: string | null
    profile: { overview: string | null; admission_summary: string | null } | null
    admission_requirements: { title: string; description: string | null; sort_order: number }[]
    tuition_items: { title: string; amount: Amount; currency: string }[]
  }
  extra: {
    program_level?: string | null
    short_title: string | null
    summary: string | null
    media?: { hero: Asset | null }
  }
  profile_extra: {
    apply_label: string | null
    apply_url: string | null
    secondary_action_label: string | null
    secondary_action_url: string | null
    admission_contact: { title: string | null; body: string | null; links: Link[] } | null
  } | null
  page: {
    labels?: Partial<ProgramCopy>
    sections: Section[]
    cta: { title: string; subtitle: string | null; actions?: Link[] } | null
  } | null
  curriculum: {
    presentation: {
      display_unit: string | null
      presentation: Presentation | null
      media?: { course_map_image: Asset | null; course_map_pdf: Asset | null }
    }
    terms: {
      label: string
      heading: string
      sort_order: number
      groups: { name: string; tab_label: string; sort_order: number; items: DisplayItem[] }[]
    }[]
    credit_groups: { label: string; credits: Amount; tone_key: string; sort_order: number }[]
    assessment_components?: { label: string; marks: Amount; tone_key: string; sort_order: number }[]
    sessions?: Session[]
    project_topics?: { topic_key: string; title: string; description: string | null; sort_order: number }[]
    specializations: {
      specialization_key: string
      name: string
      description: string | null
      icon_key: string
      tone_key: string
      sort_order: number
      courses: AcademicCourse[]
    }[]
  } | null
}

const text = (value: string | null | undefined) => value?.trim() || undefined
const ordered = <T extends { sort_order?: number }>(items: T[]) =>
  [...items].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
const icons: SpecializationIcon[] = ["ml", "data", "security", "software", "network", "iot", "games", "vr", "business"]
const highlights: HighlightIcon[] = ["lab", "specialize", "project", "chart", "people", "research", "certificate"]
const tone = (value: string): Tone => (Object.hasOwn(toneVar, value) ? (value as Tone) : "primary")
const kind = (value: string): CourseType => (Object.hasOwn(courseTypes, value) ? (value as CourseType) : "core")

function amount(value: Amount | undefined): number | undefined {
  if (value == null || (typeof value === "string" && !value.trim())) return undefined
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 ? number : undefined
}
function safeLink(value: string | null | undefined) {
  return value && /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(value) && !/[\x00-\x20\x7f\\]/.test(value)
    ? value
    : undefined
}
function entry(item: DisplayItem): CurriculumCourse[] {
  const credits = amount(item.session?.contact_hours ?? item.course?.credits ?? item.amount)
  const title = text(item.session?.title) ?? text(item.course?.title) ?? text(item.title)
  if (credits === undefined || !title) return []
  const code =
    item.entry_type === "elective_slot"
      ? (text(item.slot_key)?.toUpperCase() ?? `ELECTIVE-${item.id}`)
      : item.session
        ? (text(item.code_label) ?? String(item.session.session_no))
        : (item.course?.code ?? text(item.code_label) ?? `COURSE-${item.id}`)
  const lab =
    item.course?.lab_mode === "with"
      ? "with"
      : item.course?.lab_mode === "only" || /\blab\b/i.test(title)
        ? "only"
        : undefined
  return [
    {
      code,
      title,
      credits,
      type: item.session
        ? item.session.session_type === "class"
          ? "core"
          : "project"
        : kind(item.course?.course_type ?? item.course_type),
      lab,
    },
  ]
}

/** All four program types share CMS composition; a missing field never restores demo curriculum. */
export function toCourse(data: ApiProgram): Course {
  const { program, extra, profile_extra: profile, page, curriculum } = data
  const demo = getCourse(program.slug)
  const sections = new Map((page?.sections ?? []).map((section) => [section.section_key, section]))
  const copy = programCopy(
    Object.fromEntries(
      Object.entries(page?.labels ?? {}).filter(([, value]) => typeof value === "string")
    ) as Partial<ProgramCopy>
  )
  const display = curriculum?.presentation.presentation ?? {}
  const visible = (key: string) => !page || sections.has(key)
  const interpolate = (value: string) =>
    value
      .replaceAll("{credits}", String(amount(program.total_credits) ?? ""))
      .replaceAll("{duration}", program.duration)
  const heading = (key: string, fallback: string) => interpolate(text(sections.get(key)?.title) ?? fallback)
  const certificate = curriculum?.presentation.display_unit === "hours"
  const courseSection = certificate ? "certificate_sessions" : "curriculum_presentation"
  const electiveSection = certificate ? "certificate_capstone" : "specializations"
  const programFacts: Record<string, string | undefined> = {
    duration: text(program.duration),
    credits: amount(program.total_credits) === undefined ? undefined : String(amount(program.total_credits)),
    intakes: text(program.intake_info),
  }
  const bindings: Record<string, string> = {
    "official-fact-0": "duration",
    "official-fact-1": "credits",
    "official-fact-3": "intakes",
    "program-duration": "duration",
    "program-credits": "credits",
    "program-intakes": "intakes",
  }
  const facts = ordered(sections.get("hero")?.items ?? [])
    .filter((item) => item.item_type === "fact" && text(item.label))
    .flatMap((item) => {
      const label = item.label!.trim(),
        key = bindings[item.item_key ?? ""] ?? label.toLowerCase()
      const value = Object.hasOwn(programFacts, key) ? programFacts[key] : text(item.display_value)
      return value ? [{ label, value }] : []
    })
    .slice(0, 5)
  const overviewBody = toPlainText(program.profile?.overview)
  const overviewHighlights = ordered(sections.get("overviewhighlights")?.items ?? [])
    .filter((item) => item.item_type === "card" && text(item.title))
    .map((item) => ({
      title: item.title!,
      description: toPlainText(item.body) ?? "",
      descriptionHtml: item.body ?? undefined,
      icon: highlights.includes(item.icon_key as HighlightIcon) ? (item.icon_key as HighlightIcon) : ("lab" as const),
    }))
  const terms = ordered(curriculum?.terms ?? [])
    .map((term) => ({
      label: term.label,
      heading: term.heading,
      groups: ordered(term.groups)
        .map((group) => ({
          name: group.name,
          tab: group.tab_label || group.name,
          courses: ordered(group.items).flatMap(entry),
        }))
        .filter((group) => group.courses.length > 0),
    }))
    .filter((term) => term.groups.length > 0)
  if (!terms.length && certificate && curriculum?.sessions?.length) {
    terms.push({
      label: "",
      heading: text(display.curriculum_title) ?? "",
      groups: [
        {
          name: text(display.curriculum_title) ?? "",
          tab: "",
          courses: ordered(curriculum.sessions).flatMap((session) => {
            const credits = amount(session.contact_hours)
            return credits === undefined
              ? []
              : [
                  {
                    code: String(session.session_no),
                    title: session.title,
                    credits,
                    type: session.session_type === "class" ? ("core" as const) : ("project" as const),
                    lab: undefined,
                  },
                ]
          }),
        },
      ],
    })
  }
  const distribution = certificate
    ? ordered(curriculum?.assessment_components ?? []).flatMap((component) => {
        const credits = amount(component.marks)
        return credits === undefined ? [] : [{ label: component.label, credits, tone: tone(component.tone_key) }]
      })
    : ordered(curriculum?.credit_groups ?? []).flatMap((group) => {
        const credits = amount(group.credits)
        return credits === undefined ? [] : [{ label: group.label, credits, tone: tone(group.tone_key) }]
      })
  const areas = ordered(curriculum?.specializations ?? []).map((area) => ({
    key: area.specialization_key,
    name: area.name,
    description: toPlainText(area.description) ?? "",
    descriptionHtml: area.description ?? undefined,
    icon: icons.includes(area.icon_key as SpecializationIcon)
      ? (area.icon_key as SpecializationIcon)
      : ("software" as const),
    tone: tone(area.tone_key),
    courses: area.courses.map(({ code, title }) => ({ code, title })),
  }))
  const topics = ordered(curriculum?.project_topics ?? []).map((topic) => ({
    code: topic.topic_key,
    title: topic.title,
  }))
  const requirements = ordered(program.admission_requirements).map((item) => ({
    title: item.title,
    body: toPlainText(item.description) ?? "",
    bodyHtml: item.description ?? undefined,
  }))
  const fees = program.tuition_items.flatMap((fee) => {
    const value = amount(fee.amount)
    return value === undefined ? [] : [{ title: fee.title, amount: value, currency: fee.currency }]
  })
  const contact = profile?.admission_contact
  const hero = extra.media?.hero
  const mapImage = curriculum?.presentation.media?.course_map_image
  const mapPdf = safeLink(curriculum?.presentation.media?.course_map_pdf?.url)
  const secondary = safeLink(profile?.secondary_action_url)
  const nav = {
    overview: "overviewhighlights",
    curriculum: "creditmarks_distribution",
    courses: courseSection,
    electives: electiveSection,
    requirements: "admissionfees",
  }
  const blocks: Record<string, CourseBlockId> = {
    overviewhighlights: "overview",
    creditmarks_distribution: "curriculum",
    [courseSection]: "courses",
    course_map: "map",
    [electiveSection]: "electives",
    admissionfees: "requirements",
    other_programs: "more",
    closing_cta: "cta",
  }
  const otherCards = ordered(sections.get("other_programs")?.items ?? []).flatMap((item) => {
    const href = safeLink(item.url)
    if (item.item_type !== "card" || !item.title || !href) return []
    const image = item.media?.image
    return [
      {
        title: item.title,
        meta: item.subtitle ?? "",
        href,
        level: "ug" as const,
        levelLabel: item.label ?? undefined,
        image: image
          ? { src: image.url, alt: image.alt_text ?? item.title, position: image.image_position ?? undefined }
          : { src: "/images/campus.jpg", alt: item.title },
      },
    ]
  })
  const actions = (page?.cta?.actions ?? []).flatMap((action) => {
    const href = safeLink(action.url)
    return href ? [{ label: action.label, href }] : []
  })
  return {
    managed: true,
    heroVisible: visible("hero"),
    copy,
    sectionOrder: page
      ? [
          ...new Set(
            ordered(page.sections).flatMap((section) =>
              blocks[section.section_key] ? [blocks[section.section_key]] : []
            )
          ),
        ]
      : undefined,
    slug: program.slug,
    title: program.name,
    shortTitle: text(extra.short_title) ?? program.name,
    level: program.degree_type,
    summary: text(extra.summary) ?? "",
    image: hero
      ? { src: hero.url, alt: hero.alt_text || program.name, position: hero.image_position ?? undefined }
      : (demo?.image ?? { src: "/images/campus.jpg", alt: program.name }),
    apply: {
      label: text(profile?.apply_label) ?? copy.apply_label,
      href: safeLink(profile?.apply_url) ?? actions[0]?.href ?? demo?.apply.href ?? "/#programs",
    },
    secondaryAction: secondary
      ? { label: text(profile?.secondary_action_label) ?? copy.secondary_label, href: secondary }
      : undefined,
    facts:
      facts.length || page
        ? facts
        : Object.entries(programFacts).flatMap(([key, value]) =>
            value ? [{ label: key[0].toUpperCase() + key.slice(1), value }] : []
          ),
    sectionLabels: Object.fromEntries(
      Object.entries(nav).map(([id, section]) => [
        id,
        text(sections.get(section)?.nav_label) ?? copy[`nav_${id}` as keyof ProgramCopy],
      ])
    ),
    overview:
      overviewBody && visible("overviewhighlights")
        ? {
            title: heading("overviewhighlights", copy.overview_title),
            body: overviewBody,
            bodyHtml: program.profile?.overview ?? undefined,
            highlights: overviewHighlights.length ? overviewHighlights : undefined,
          }
        : undefined,
    credits:
      distribution.length && visible("creditmarks_distribution")
        ? {
            title: heading(
              "creditmarks_distribution",
              text(display[certificate ? "assessment_title" : "credits_title"]) ?? copy.nav_curriculum
            ),
            subtitle:
              text(sections.get("creditmarks_distribution")?.subtitle) ??
              text(display[certificate ? "assessment_subtitle" : "credits_subtitle"]) ??
              "",
            note:
              text(sections.get("creditmarks_distribution")?.note) ??
              text(display[certificate ? "assessment_note" : "credits_note"]) ??
              "",
            unit: certificate ? "marks" : "credits",
            split: distribution,
          }
        : undefined,
    curriculum:
      terms.length && visible(courseSection) && (certificate || visible("course_entries"))
        ? {
            title: heading(courseSection, text(display.curriculum_title) ?? copy.nav_courses),
            subtitle: text(sections.get(courseSection)?.subtitle) ?? text(display.curriculum_subtitle) ?? "",
            note: text(display.note),
            unit: certificate ? "hours" : "credits",
            terms,
            legend: Object.entries(courseTypes).map(([type, value]) => ({
              type: type as CourseType,
              label: text(sections.get(courseSection)?.options?.[`legend_${type}`]) ?? value.label,
            })),
          }
        : undefined,
    courseMap:
      visible("course_map") && mapImage && mapImage.width && mapImage.height
        ? {
            image: {
              src: mapImage.url,
              alt: mapImage.alt_text || copy.nav_map,
              width: mapImage.width,
              height: mapImage.height,
              position: mapImage.image_position ?? undefined,
            },
            pdf: mapPdf,
            description: text(display.course_map_description) ?? "",
          }
        : undefined,
    electives:
      visible(electiveSection) && (areas.length || topics.length)
        ? {
            title: heading(electiveSection, text(display.electives_title) ?? copy.nav_electives),
            subtitle: text(sections.get(electiveSection)?.subtitle) ?? text(display.electives_subtitle) ?? "",
            note: text(display.electives_note),
            ...(areas.length ? { areas, options: undefined } : { options: topics, areas: undefined }),
          }
        : undefined,
    admission:
      visible("admissionfees") && (requirements.length || fees.length || contact)
        ? {
            title: heading("admissionfees", text(display.admission_title) ?? copy.admission_title),
            subtitle: text(sections.get("admissionfees")?.subtitle) ?? text(display.admission_subtitle) ?? "",
            requirements,
            fees,
            contact: contact
              ? {
                  title: text(contact.title) ?? copy.contact_title,
                  body: toPlainText(contact.body) ?? "",
                  links: contact.links.flatMap((link) => {
                    const href = safeLink(link.url)
                    return href ? [{ label: link.label, href }] : []
                  }),
                }
              : undefined,
          }
        : undefined,
    otherPrograms: visible("other_programs")
      ? {
          title: heading("other_programs", copy.more_title),
          subtitle: text(sections.get("other_programs")?.subtitle) ?? copy.more_subtitle,
          programs: otherCards,
        }
      : undefined,
    cta:
      page?.cta && visible("closing_cta")
        ? { title: page.cta.title, subtitle: page.cta.subtitle ?? "", actions }
        : undefined,
  }
}
