import { afterEach, expect, test } from "bun:test"

import api from "../src/api/axios.ts"
import { getCourseDetails, getProgramCards } from "../src/api/courses.ts"
import { toCourse } from "../src/api/program-adapter.ts"
import { getCourse } from "../src/features/courses/data/index.ts"
import { renderToStaticMarkup } from "react-dom/server"
import { createElement } from "react"
import { CmsRichText } from "../src/components/shared/cms-rich-text.tsx"
import { formatAmount } from "../src/features/courses/tones.ts"

const originalAdapter = api.defaults.adapter
afterEach(() => {
  api.defaults.adapter = originalAdapter
})

function source() {
  const item = (id, code, title, value, type = "core") => ({
    id,
    entry_type: "course",
    slot_key: null,
    code_label: code,
    title,
    amount: value,
    course_type: type,
    sort_order: id,
    course: null,
  })
  return {
    program: {
      slug: "bsc-in-cse",
      name: "CMS CSE title",
      degree_type: "Undergraduate",
      duration: "4 years",
      total_credits: "140.00",
      intake_info: "Spring and Fall",
      profile: { overview: "<p>Overview updated in the CMS.</p>" },
      admission_requirements: [{ title: "Eligibility", description: "<p>Updated requirements.</p>", sort_order: 1 }],
      tuition_items: [{ title: "Standard fee", amount: "594000.00", currency: "BDT" }],
    },
    extra: {
      short_title: "CMS CSE",
      summary: "CMS summary",
      media: { hero: { url: "https://example.test/hero.jpg", alt_text: "CMS image", image_position: "50% 20%" } },
    },
    profile_extra: {
      apply_label: "Apply",
      apply_url: "https://example.test/apply",
      secondary_action_label: "Syllabus",
      secondary_action_url: "https://example.test/syllabus",
      admission_contact: {
        title: "Department",
        body: "<p>Contact us.</p>",
        links: [{ label: "Email", url: "mailto:cse@example.test" }],
      },
    },
    page: {
      cta: { title: "Join CSE", subtitle: "Applications open" },
      sections: [
        {
          section_key: "hero",
          sort_order: 0,
          items: [{ item_type: "fact", label: "Credits", display_value: "140", sort_order: 0 }],
        },
        ...[
          "overviewhighlights",
          "creditmarks_distribution",
          "curriculum_presentation",
          "course_entries",
          "course_map",
          "specializations",
          "admissionfees",
          "other_programs",
          "closing_cta",
          "certificate_sessions",
          "certificate_capstone",
        ].map((section_key, index) => ({ section_key, sort_order: index + 1, items: [] })),
      ],
    },
    curriculum: {
      presentation: {
        display_unit: "credits",
        presentation: { curriculum_title: "CMS curriculum", note: "Effective session unspecified." },
        media: { course_map_image: null, course_map_pdf: null },
      },
      terms: [
        {
          label: "Groups 1–3",
          heading: "First course groups",
          sort_order: 0,
          groups: [
            {
              name: "Group 1",
              tab_label: "1",
              sort_order: 0,
              items: [
                item(2, "CSE-1102", "Programming Lab", "1.00"),
                item(1, "CSE-1101", "Discrete Mathematics", "3.00"),
                item(3, "SUB-599", "Ethics", "0.00", "general"),
                {
                  ...item(4, "*", "Elective 01", "3.00", "elective"),
                  entry_type: "elective_slot",
                  slot_key: "elective-01",
                },
                {
                  ...item(5, "BNG-1101/1103", "Bangladesh Studies or Bangla", "3.00", "general"),
                  entry_type: "alternative",
                },
              ],
            },
          ],
        },
      ],
      credit_groups: [{ label: "Core", credits: "65.00", tone_key: "primary", sort_order: 1 }],
      specializations: [
        {
          specialization_key: "ai",
          name: "Artificial intelligence",
          description: "<p>CMS elective area.</p>",
          icon_key: "ml",
          tone_key: "indigo",
          sort_order: 0,
          courses: [{ code: "CSE-5107", title: "Artificial Neural Network" }],
        },
      ],
    },
  }
}

test("CSE uses the website program endpoint and CMS fields rather than demo text", async () => {
  const requests = []
  api.defaults.adapter = async (config) => {
    requests.push(config.url)
    return { config, status: 200, statusText: "OK", headers: {}, data: { data: source() } }
  }
  const course = await getCourseDetails("bsc-in-cse")
  expect(requests).toEqual(["/v1/website/programs/bsc-in-cse"])
  expect(course.title).toBe("CMS CSE title")
  expect(course.summary).toBe("CMS summary")
  expect(course.overview.body).toBe("Overview updated in the CMS.")
  expect(course.image.src).toBe("https://example.test/hero.jpg")
  expect(course.facts).toEqual([{ label: "Credits", value: "140" }])
  expect(course.admission.fees).toEqual([{ title: "Standard fee", amount: 594000, currency: "BDT" }])
  expect(course.cta.title).toBe("Join CSE")
})

test("program duration, credits and intakes override old hero display values", () => {
  const data = source()
  data.program.duration = "10 years"
  data.program.total_credits = "150.00"
  data.program.intake_info = "Fall only"
  data.page.sections[0].items = [
    { item_type: "fact", label: "Duration", display_value: "4 years", sort_order: 0 },
    { item_type: "fact", label: "Credits", display_value: "140", sort_order: 1 },
    { item_type: "fact", label: "Intakes", display_value: "Spring and Fall", sort_order: 2 },
    { item_type: "fact", label: "Credit-bearing courses", display_value: "58", sort_order: 3 },
  ]
  expect(toCourse(data).facts).toEqual([
    { label: "Duration", value: "10 years" },
    { label: "Credits", value: "150" },
    { label: "Intakes", value: "Fall only" },
    { label: "Credit-bearing courses", value: "58" },
  ])
})

test("cleared canonical facts do not bring back stale hero values", () => {
  const data = source()
  data.program.total_credits = null
  expect(toCourse(data).facts).toEqual([])
})

test("curriculum keeps CMS order, separate labs, zero credits, alternative entries and unique elective codes", () => {
  const course = toCourse(source())
  const rows = course.curriculum.terms[0].groups[0].courses
  expect(rows.map((row) => row.code)).toEqual(["CSE-1101", "CSE-1102", "SUB-599", "ELECTIVE-01", "BNG-1101/1103"])
  expect(rows[1]).toMatchObject({ title: "Programming Lab", credits: 1, lab: "only" })
  expect(rows[2].credits).toBe(0)
  expect(course.curriculum.note).toBe("Effective session unspecified.")
  expect(course.electives.areas[0].courses).toEqual([{ code: "CSE-5107", title: "Artificial Neural Network" }])
  expect(course.courseMap).toBeUndefined()
})

test("CMS overview card items render the right-hand highlights in their saved order", () => {
  const data = source()
  data.page.sections.push({
    section_key: "overviewhighlights",
    items: [
      {
        item_type: "card",
        title: "Finish with real work",
        body: "<p>Build a project.</p>",
        icon_key: "project",
        sort_order: 2,
      },
      {
        item_type: "card",
        title: "Hands-on from day one",
        body: "<p>Learn in labs.</p>",
        icon_key: "lab",
        sort_order: 0,
      },
      {
        item_type: "card",
        title: "Specialize your way",
        body: "<p>Choose electives.</p>",
        icon_key: "specialize",
        sort_order: 1,
      },
    ],
  })
  expect(
    toCourse(data).overview.highlights.map(({ title, description, icon }) => ({ title, description, icon }))
  ).toEqual([
    { title: "Hands-on from day one", description: "Learn in labs.", icon: "lab" },
    { title: "Specialize your way", description: "Choose electives.", icon: "specialize" },
    { title: "Finish with real work", description: "Build a project.", icon: "project" },
  ])
})

test("the three unfinished program pages retain demo content when no published API record exists", async () => {
  api.defaults.adapter = async () => {
    throw { response: { status: 404 } }
  }
  for (const slug of ["bsc-in-data-science", "msc-in-data-science-and-ml", "certificate-in-data-analysis"]) {
    expect(await getCourseDetails(slug)).toEqual(getCourse(slug))
  }
})

test("a successful response with no curriculum does not restore the old demo curriculum", () => {
  const data = source()
  data.curriculum = null
  const result = toCourse(data)
  expect(result.curriculum).toBeUndefined()
  expect(result.credits).toBeUndefined()
  expect(result.electives).toBeUndefined()
})

test("missing or invalid amounts never turn into zero-credit courses or free tuition", () => {
  const data = source()
  data.curriculum.terms[0].groups[0].items[0].amount = null
  data.curriculum.credit_groups[0].credits = "invalid"
  data.program.tuition_items[0].amount = null
  const result = toCourse(data)
  expect(result.curriculum.terms[0].groups[0].courses.map((row) => row.code)).not.toContain("CSE-1102")
  expect(result.admission.fees).toEqual([])
  expect(result.credits).toBeUndefined()
})

test("missing contact data and unexpected icon values are safe", () => {
  const data = source()
  data.profile_extra.admission_contact = null
  data.curriculum.specializations[0].icon_key = "unknown"
  data.curriculum.specializations[0].tone_key = "unknown"
  const result = toCourse(data)
  expect(result.admission.contact).toBeUndefined()
  expect(result.electives.areas[0]).toMatchObject({ icon: "software", tone: "primary" })
})

test("unsafe CMS links are excluded", () => {
  const data = source()
  data.profile_extra.secondary_action_url = "javascript:alert(1)"
  data.profile_extra.admission_contact.links.push({ label: "Unsafe", url: "javascript:alert(1)" })
  const result = toCourse(data)
  expect(result.secondaryAction).toBeUndefined()
  expect(result.admission.contact.links).toEqual([{ label: "Email", href: "mailto:cse@example.test" }])
})

test("unpublished CSE returns 404 to the page cache and API outages propagate for fallback", async () => {
  api.defaults.adapter = async () => {
    throw { response: { status: 404 } }
  }
  await expect(getCourseDetails("bsc-in-cse")).rejects.toMatchObject({ status: 404 })
  api.defaults.adapter = async () => {
    throw { response: { status: 503 } }
  }
  await expect(getCourseDetails("bsc-in-cse")).rejects.toMatchObject({ status: 503 })
})

test("all four program types use published, ready CMS records", async () => {
  for (const slug of [
    "bsc-in-cse",
    "bsc-in-data-science",
    "msc-in-data-science-and-ml",
    "certificate-in-data-analysis",
  ]) {
    api.defaults.adapter = async (config) => {
      const data = source()
      data.program.slug = slug
      data.program.name = `CMS ${slug}`
      return { config, status: 200, statusText: "OK", headers: {}, data: { data } }
    }
    expect((await getCourseDetails(slug)).title).toBe(`CMS ${slug}`)
  }
})

test("certificate pages render session hours, assessment marks and capstone choices", () => {
  const data = source()
  data.program.slug = "certificate-in-data-analysis"
  data.curriculum.presentation.display_unit = "hours"
  data.curriculum.terms = []
  data.curriculum.specializations = []
  data.curriculum.sessions = [
    { session_no: 1, title: "CMS class title", contact_hours: "2.00", session_type: "class", sort_order: 0 },
  ]
  data.curriculum.assessment_components = [
    { label: "Practical exam", marks: "45.00", tone_key: "primary", sort_order: 0 },
    { label: "Report", marks: "55.00", tone_key: "brand", sort_order: 1 },
  ]
  data.curriculum.project_topics = [{ topic_key: "topic-one", title: "CMS capstone topic", sort_order: 0 }]
  const course = toCourse(data)
  expect(course.curriculum.unit).toBe("hours")
  expect(course.curriculum.terms[0].groups[0].courses[0]).toMatchObject({ title: "CMS class title", credits: 2 })
  expect(course.credits.unit).toBe("marks")
  expect(course.credits.split.reduce((sum, item) => sum + item.credits, 0)).toBe(100)
  expect(course.electives.options).toEqual([{ code: "topic-one", title: "CMS capstone topic" }])
})

test("linked course and session content takes precedence over outdated duplicated display text", () => {
  const data = source()
  const item = data.curriculum.terms[0].groups[0].items[0]
  item.course = {
    code: "CSE-NEW",
    title: "Updated assigned course",
    credits: "2.00",
    course_type: "science",
    lab_mode: "with",
  }
  expect(toCourse(data).curriculum.terms[0].groups[0].courses[1]).toMatchObject({
    code: "CSE-NEW",
    title: "Updated assigned course",
    credits: 2,
    lab: "with",
    type: "science",
  })
  item.session = { session_no: 1, title: "Updated session", contact_hours: "3.00", session_type: "exam", sort_order: 0 }
  expect(toCourse(data).curriculum.terms[0].groups[0].courses[1]).toMatchObject({
    title: "Updated session",
    credits: 3,
    type: "project",
  })
})

test("CMS page labels, section headings, visibility and ordering reach the page view model", () => {
  const data = source()
  data.page.labels = {
    tuition_title: "Program investment",
    lab_only: "Practical session",
    credit_plural: "credit units",
  }
  const overview = data.page.sections.find((section) => section.section_key === "overviewhighlights")
  overview.title = "Why study this degree?"
  const admission = data.page.sections.find((section) => section.section_key === "admissionfees")
  admission.title = "Join the program"
  admission.sort_order = -1
  data.page.cta.actions = [{ label: "Register today", url: "https://example.test/register" }]
  const result = toCourse(data)
  expect(result.overview.title).toBe("Why study this degree?")
  expect(result.admission.title).toBe("Join the program")
  expect(result.sectionOrder[0]).toBe("requirements")
  expect(result.copy.tuition_title).toBe("Program investment")
  expect(result.cta.actions).toEqual([{ label: "Register today", href: "https://example.test/register" }])
  expect(formatAmount(3, "credits", result.copy)).toBe("3 credit units")
  data.page.sections = data.page.sections.filter((section) => section.section_key !== "overviewhighlights")
  expect(toCourse(data).overview).toBeUndefined()
  expect(toCourse(data).sectionOrder).not.toContain("overview")
})

test("renaming a bound fact label keeps the canonical program value", () => {
  const data = source()
  data.program.duration = "10 years"
  data.page.sections[0].items = [
    { item_key: "program-duration", item_type: "fact", label: "How long?", display_value: "4 years", sort_order: 0 },
  ]
  expect(toCourse(data).facts).toEqual([{ label: "How long?", value: "10 years" }])
})

test("formatted CMS text renders safely without executing HTML attributes or scripts", () => {
  const html = renderToStaticMarkup(
    createElement(CmsRichText, {
      html: '<p>Study <strong>computing</strong>.</p><ul><li>Hands-on labs</li></ul><script>alert(1)</script><a href="javascript:alert(1)" onclick="bad()">Read more</a>',
    })
  )
  expect(html).toContain("<strong>computing</strong>")
  expect(html).toContain("<ul><li>Hands-on labs</li></ul>")
  expect(html).not.toMatch(/<script|onclick|javascript:/)
})

test("homepage program cards update published records while keeping unfinished demo cards", async () => {
  api.defaults.adapter = async (config) => ({
    config,
    status: 200,
    statusText: "OK",
    headers: {},
    data:
      config.url === "/v1/programs"
        ? { data: [{ slug: "bsc-in-cse" }], meta: { pagination: { last_page: 1 } } }
        : { data: source() },
  })
  const cards = await getProgramCards()
  expect(cards).toHaveLength(4)
  expect(cards.find((card) => card.href === "/courses/bsc-in-cse").title).toBe("CMS CSE title")
  expect(cards.find((card) => card.href === "/courses/certificate-in-data-analysis").title).toContain("Certificate")
})
