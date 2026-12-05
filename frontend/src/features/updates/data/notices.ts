import { contact, links } from "@/config/site"
import type { NoticesPage } from "@/features/updates/types"

// The notices themselves come from Laravel (GET /v1/website/notices, see api/notices.ts); the list
// below only shows if Laravel can't be reached. The rest (intro, help box) is static.
export const noticesPage: NoticesPage = {
  intro: {
    eyebrow: "Updates",
    title: "Notices",
    summary:
      "Admission, exams, class routines and other official notices for CSE students. Pinned notices stay on top.",
    image: { src: "/images/campus.jpg" },
  },
  categories: [
    { key: "admission", label: "Admission" },
    { key: "exams", label: "Exams" },
    { key: "routine", label: "Class routine" },
    { key: "students", label: "Students" },
    { key: "courses", label: "Courses" },
    { key: "alumni", label: "Alumni" },
  ],
  notices: [
    {
      id: "spring-2027-admission",
      category: "admission",
      date: null,
      title: "Admission is going on for Spring 2027",
      pinned: true,
      file: null,
      link: links.admission,
    },
    {
      id: "iupc-2026-registration",
      category: "students",
      date: null,
      title: "IUPC 2026 team registration is ongoing",
      pinned: true,
      file: null,
      link: "https://www.iupc.sub.edu.bd",
    },
    { id: "midterm-fall-2026", category: "exams", date: null, title: "[Midterm exam schedule, Fall 2026]", file: null },
    { id: "routine-fall-2026", category: "routine", date: null, title: "[Class routine, Fall 2026]", file: null },
    {
      id: "mygov-certificate-verification",
      category: "students",
      date: null,
      title: "Certificate verification for students going abroad is now on mygov.bd",
      file: null,
      link: "https://sub.ac.bd/page/mygov-apostille-bd",
    },
    {
      id: "spss-registration",
      category: "courses",
      date: null,
      title: "Registration for the next SPSS certificate batch: [Dates]",
      file: null,
    },
    {
      id: "alumni-survey",
      category: "alumni",
      date: null,
      title: "Share your feedback in the SUB Alumni Survey",
      file: null,
      link: "https://sub.ac.bd/page/sub-alumni-survey",
    },
    { id: "final-fall-2026", category: "exams", date: null, title: "[Final exam schedule, Fall 2026]", file: null },
    { id: "holiday", category: "students", date: null, title: "[Holiday notice]", file: null },
  ],
  help: {
    title: "Can’t find a notice?",
    text: "Ask the CSE office. The admission office is also open on Fridays and Saturdays.",
    link: { label: contact.officeEmail, href: `mailto:${contact.officeEmail}` },
  },
}
