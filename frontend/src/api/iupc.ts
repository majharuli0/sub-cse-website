import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { iupcLinks, iupcPage, type IupcContent } from "@/features/iupc/data/iupc"

type ApiIupc =
  | { published: false }
  | {
      published: true
      title: string
      details: string | null
      edition_year: string | null
      lead: string | null
      contest_date_label: string | null
      contest_date_note: string | null
      fee_label: string | null
      fee_note: string | null
      prize_label: string | null
      team_label: string | null
      registration_open: boolean
      registration_opens_at: string | null
      registration_closes_at: string | null
      register_url: string | null
      login_url: string | null
      notices_url: string | null
      contact_email: string | null
      contact_phone: string | null
      bkash_number: string | null
      venue: string | null
      facebook_url: string | null
      milestones: { label: string; date: string }[] | null
      faqs: { question: string; answer: string }[] | null
      archive:
        | {
            year: string
            title: string
            meta?: string
            champion?: string
            first_runner_up?: string
            second_runner_up?: string
            note?: string
          }[]
        | null
      band_title: string | null
      band_text: string | null
      notices: { slug: string; title: string; body: string | null; published_at: string | null; is_pinned: boolean }[]
    }

const ZONE = "Asia/Dhaka"
const DAY = 86_400_000
const fmt = (at: number, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, ...options }).format(at)
const dayLabel = (at: number) => fmt(at, { day: "numeric", month: "short", year: "numeric" })
/** "2027-01-16" as the start of that day in Bangladesh (UTC+6). */
const bdDay = (date: string) => Date.parse(`${date}T00:00:00+06:00`)
const lines = (html: string | null | undefined) =>
  (toPlainText(html) ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)

/** This edition from the CMS in the page's shape; anything the CMS leaves empty keeps the page's own text. */
export function toIupcContent(data: ApiIupc, now = Date.now()): IupcContent {
  if (!data.published) return { page: iupcPage, links: iupcLinks }
  const base = iupcPage
  const opened = data.registration_opens_at ? Date.parse(data.registration_opens_at) : base.registration.opened
  const deadline = data.registration_closes_at ? Date.parse(data.registration_closes_at) : base.registration.deadline
  const links = {
    register: data.register_url ?? iupcLinks.register,
    login: data.login_url ?? iupcLinks.login,
    notices: data.notices_url ?? iupcLinks.notices,
    email: data.contact_email ?? iupcLinks.email,
    phone: data.contact_phone ?? iupcLinks.phone,
    bkash: data.bkash_number ?? iupcLinks.bkash,
  }
  const [contestDay, fee, prize, team] = base.hero.keys
  const notices = data.notices.map((notice) => {
    const at = notice.published_at ? Date.parse(notice.published_at) : now
    return {
      day: fmt(at, { day: "2-digit" }),
      month: fmt(at, { month: "short", year: "numeric" }),
      isNew: now - at < 14 * DAY,
      title: notice.title,
      text: toPlainText(notice.body) ?? "",
      href: `/notices#${notice.slug}`,
    }
  })
  const year = data.edition_year ?? base.hero.year
  const current = {
    year,
    current: true,
    title: data.title,
    meta: [data.contest_date_label && `Contest day ${data.contest_date_label}`, data.venue].filter(Boolean).join(", "),
    places: [
      { place: "Status", team: data.registration_open && now < deadline ? "Registration open" : "Registration closed" },
    ],
    note: "",
  }
  const page: typeof iupcPage = {
    ...base,
    meta: { ...base.meta, title: data.title },
    hero: {
      ...base.hero,
      year,
      lead: data.lead ?? base.hero.lead,
      keys: [
        {
          ...contestDay,
          value: data.contest_date_label ?? contestDay.value,
          note: data.contest_date_note ?? contestDay.note,
        },
        { ...fee, value: data.fee_label ?? fee.value, note: data.fee_note ?? fee.note },
        { ...prize, value: data.prize_label ?? prize.value },
        { ...team, value: data.team_label ?? team.value },
      ],
    },
    registration: {
      open: data.registration_open,
      opened,
      deadline,
      openedLabel: `Opened ${dayLabel(opened)}`,
      deadlineLabel: `${dayLabel(deadline)}, ${fmt(deadline, { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase()}`,
      closesLabel: `closes ${dayLabel(deadline)}`,
    },
    milestones: data.milestones?.length
      ? data.milestones.map((item) => {
          const at = bdDay(item.date)
          return { label: item.label, date: dayLabel(at), weekday: fmt(at, { weekday: "long" }), at }
        })
      : base.milestones,
    latestNotice: notices[0]?.title ?? base.latestNotice,
    notices: notices.length ? notices : base.notices,
    about: { ...base.about, intro: lines(data.details).length ? lines(data.details) : base.about.intro },
    fee: data.fee_label ?? base.fee,
    archive: [
      current,
      ...(data.archive ?? []).map((edition) => ({
        year: edition.year,
        title: edition.title,
        meta: edition.meta ?? "",
        places: [
          { place: "Champion", team: edition.champion },
          { place: "1st runner-up", team: edition.first_runner_up },
          { place: "2nd runner-up", team: edition.second_runner_up },
        ].filter((place): place is { place: string; team: string } => !!place.team),
        note: edition.note ?? "",
      })),
    ],
    faqs: data.faqs?.length ? data.faqs.map((faq) => ({ q: faq.question, a: faq.answer })) : base.faqs,
    contact: {
      venue: data.venue ?? base.contact.venue,
      facebook: data.facebook_url
        ? { label: data.facebook_url.replace(/^https?:\/\/(www\.)?/, ""), href: data.facebook_url }
        : base.contact.facebook,
    },
    band: { title: data.band_title ?? base.band.title, text: data.band_text ?? base.band.text },
  }
  return { page, links }
}

export async function getIupcContent(): Promise<IupcContent> {
  const response = await api.get<{ data: ApiIupc }>(ENDPOINTS.IUPC)
  return toIupcContent(response.data.data)
}
