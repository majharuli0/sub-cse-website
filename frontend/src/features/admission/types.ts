// Shapes for /admission. Plain JSON (icons are keys, not components), so a Laravel endpoint can return
// the same shape later without the components changing.

import type { Media, PageLink } from "@/features/about/types"

export type StepIcon = "eligibility" | "documents" | "apply" | "test" | "enroll"

/** One stop on the admission road. */
export type AdmissionStep = {
  icon: StepIcon
  title: string
  body: string
  points?: string[]
  /** A short line under the points, e.g. what master's applicants also need. */
  note?: string
  /** `apply` is replaced by the online application link from Site settings. */
  links?: (PageLink | { label: string; href: "apply" })[]
}

/** A group of eligibility rules, e.g. for the B.Sc. or the M.Sc. programs. */
export type RuleGroup = { title: string; rules: string[] }

export type AdmissionPage = {
  intro: {
    eyebrow: string
    title: string
    summary: string
    facts: { label: string; value: string }[]
  }
  welcome: {
    /** Above the chairman's message. */
    eyebrow: string
    /** Eyebrow, title and paragraphs shown instead while the chairman's message (Admin → About) has no text. */
    fallbackEyebrow: string
    title: string
    paragraphs: string[]
    /** An embeddable video URL (e.g. https://www.youtube-nocookie.com/embed/<id>); shown instead of the photo. */
    video?: { src: string; title: string }
    /** Used only when the About page has no chairman photo. */
    photo: Media
  }
  programs: { title: string; subtitle: string }
  roadmap: {
    title: string
    subtitle: string
    start: string
    finish: { title: string; body: string }
    steps: AdmissionStep[]
  }
  requirements: {
    title: string
    subtitle: string
    eligibility: { title: string; groups: RuleGroup[]; notEligible: string }
    documents: { title: string; items: string[] }
    test: { title: string; rows: { label: string; value: string }[]; note: string; link: PageLink }
  }
  faq: { title: string; subtitle: string; items: { question: string; answer: string; links?: PageLink[] }[] }
}
