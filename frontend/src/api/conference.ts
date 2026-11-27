import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { toPlainText } from "@/api/plain-text"
import { conferencePage, trackTones, type Tone } from "@/features/conference/data/conference"

type Item = Record<string, string | null | undefined>
type ApiConference =
  | { published: false }
  | {
      published: true
      year: string
      title: string
      kicker: string | null
      status_line: string | null
      lead: string | null
      starts_on: string | null
      ends_on: string | null
      paper_deadline: string | null
      co_sponsor: string | null
      about_title: string | null
      about: string | null
      glance: Item[] | null
      tracks: Item[] | null
      cfp_pdf_url: string | null
      important_dates: Item[] | null
      speakers: Item[] | null
      submission_opens: string | null
      submission_portal_url: string | null
      program_days: Item[] | null
      registration_text: string | null
      registration_opens: string | null
      registration_form_url: string | null
      fees: Item[] | null
      venue_name: string | null
      venue_address: string | null
      venue_travel: string | null
      directions_url: string | null
      committees: Item[] | null
      sponsors: Item[] | null
      contact_email: string | null
      contact_phone: string | null
      faqs: Item[] | null
      previous_editions: string | null
      media: { venue_photo: { url: string; alt_text: string | null } | null }
    }

export type ConferencePage = typeof conferencePage

/** "2027-03-10" as "10 Mar 2027" (a calendar day, so no time zone shift). */
const day = (date: string | null | undefined) => {
  if (!date) return ""
  const [y, m, d] = date.split("-").map(Number)
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    Date.UTC(y, m - 1, d)
  )
}
/** "10 to 12 Mar 2027", or one day when the conference lasts a day. */
const range = (start: string | null, end: string | null) => {
  if (!start) return ""
  if (!end || end === start) return day(start)
  const [a, b] = [day(start).split(" "), day(end).split(" ")]
  return a[1] === b[1] && a[2] === b[2] ? `${a[0]} to ${day(end)}` : `${day(start)} to ${day(end)}`
}
const lines = (text: string | null | undefined) =>
  (text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
const text = (value: string | null | undefined) => value?.trim() || undefined
const filled = (items: Item[] | null | undefined): items is Item[] => !!items && items.length > 0
const groupTones: Record<string, Tone> = {
  "Organizing committee": "coral",
  "Technical committee": "mint",
  "Advisory committee": "violet",
}

/** The newest published edition in the page's shape; anything the CMS leaves empty keeps the page's own text. */
export function toConferencePage(data: ApiConference): ConferencePage {
  const base = conferencePage
  if (!data.published) return base
  const dates = range(data.starts_on, data.ends_on)
  const [datesFact, venueFact, deadlineFact] = base.hero.facts
  const committees = filled(data.committees)
    ? [...new Set(data.committees.map((member) => member.group ?? "Organizing committee"))].map((group) => ({
        title: group,
        tone: groupTones[group] ?? "sky",
        members: data
          .committees!.filter((member) => (member.group ?? "Organizing committee") === group)
          .map((member) => ({ role: member.role ?? "", name: member.name ?? "" })),
      }))
    : base.committees.groups
  const tiers = filled(data.sponsors)
    ? (["Platinum", "Gold", "Silver"] as const).flatMap((tier) => {
        const names = data.sponsors!.filter((sponsor) => sponsor.tier === tier).map((sponsor) => sponsor.name ?? "")
        return names.length
          ? [{ name: tier, level: tier.toLowerCase() as "platinum" | "gold" | "silver", logos: names }]
          : []
      })
    : base.sponsors.tiers
  const phoneDigits = data.contact_phone?.replace(/[^\d+]/g, "")

  return {
    ...base,
    meta: { ...base.meta, title: `${data.title} ${data.year}` },
    hero: {
      ...base.hero,
      status: text(data.status_line) ?? base.hero.status,
      kicker: text(data.kicker) ?? base.hero.kicker,
      title: data.title,
      year: data.year,
      lead: text(data.lead) ?? base.hero.lead,
      facts: [
        { ...datesFact, value: dates || datesFact.value },
        { ...venueFact, value: text(data.venue_name) ?? venueFact.value },
        { ...deadlineFact, value: day(data.paper_deadline) || deadlineFact.value },
      ],
      organizers: [
        base.hero.organizers[0],
        { ...base.hero.organizers[1], value: text(data.co_sponsor) ?? base.hero.organizers[1].value },
      ],
    },
    about: {
      ...base.about,
      title: text(data.about_title) ?? base.about.title,
      paragraphs: lines(toPlainText(data.about)).length ? lines(toPlainText(data.about)) : base.about.paragraphs,
      glance: filled(data.glance)
        ? data.glance.map((item, i) => ({
            label: item.label ?? "",
            value: item.value ?? "",
            tone: trackTones[i] ?? null,
          }))
        : base.about.glance,
    },
    cfp: {
      ...base.cfp,
      pdf: data.cfp_pdf_url ? { label: "Download the call for papers", href: data.cfp_pdf_url } : base.cfp.pdf,
      tracks: filled(data.tracks)
        ? data.tracks.map((track) => ({ title: track.title ?? "", topics: lines(track.topics) }))
        : base.cfp.tracks,
    },
    dates: {
      ...base.dates,
      items: filled(data.important_dates)
        ? data.important_dates.map((item) => ({ label: item.label ?? "", date: day(item.date) }))
        : base.dates.items,
      conference: {
        ...base.dates.conference,
        date: dates || base.dates.conference.date,
        place: text(data.venue_name) ?? base.dates.conference.place,
      },
    },
    speakers: {
      ...base.speakers,
      items: filled(data.speakers)
        ? data.speakers.map((speaker) => ({
            role: speaker.role ?? "Keynote",
            name: speaker.name ?? "",
            affiliation: speaker.affiliation ?? "",
          }))
        : base.speakers.items,
    },
    authors: {
      ...base.authors,
      submit: {
        ...base.authors.submit,
        opens: text(data.submission_opens) ?? base.authors.submit.opens,
        portal: data.submission_portal_url
          ? { label: "Open the submission portal", href: data.submission_portal_url }
          : base.authors.submit.portal,
      },
    },
    program: {
      ...base.program,
      days: filled(data.program_days)
        ? data.program_days.map((item) => ({
            label: item.label ?? "",
            date: day(item.date) || "[Date]",
            items: lines(item.items),
          }))
        : base.program.days,
    },
    registration: {
      ...base.registration,
      text: text(data.registration_text) ?? base.registration.text,
      opens: text(data.registration_opens) ?? base.registration.opens,
      form: data.registration_form_url
        ? { label: "Register now", href: data.registration_form_url }
        : base.registration.form,
      fees: filled(data.fees)
        ? data.fees.map((fee) => ({ category: fee.category ?? "", local: fee.local ?? "", foreign: fee.foreign ?? "" }))
        : base.registration.fees,
    },
    venue: {
      ...base.venue,
      title: text(data.venue_name) ?? base.venue.title,
      address: text(data.venue_address) ?? base.venue.address,
      travel: text(data.venue_travel) ?? base.venue.travel,
      image: data.media.venue_photo
        ? { src: data.media.venue_photo.url, alt: data.media.venue_photo.alt_text ?? base.venue.image.alt }
        : base.venue.image,
      directions: data.directions_url ?? base.venue.directions,
    },
    committees: { ...base.committees, groups: committees },
    sponsors: { ...base.sponsors, tiers },
    contact: {
      ...base.contact,
      email: data.contact_email
        ? { label: data.contact_email, href: `mailto:${data.contact_email}` }
        : base.contact.email,
      phone:
        data.contact_phone && phoneDigits
          ? { label: data.contact_phone, href: `tel:${phoneDigits}` }
          : base.contact.phone,
      previous: { ...base.contact.previous, text: text(data.previous_editions) ?? base.contact.previous.text },
      faqs: filled(data.faqs)
        ? data.faqs.map((faq) => ({ q: faq.question ?? "", a: faq.answer ?? "" }))
        : base.contact.faqs,
    },
  }
}

export async function getConferencePage(): Promise<ConferencePage> {
  const response = await api.get<{ data: ApiConference }>(ENDPOINTS.CONFERENCE)
  return toConferencePage(response.data.data)
}
