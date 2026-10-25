import { contact, programLinks } from "@/config/site"
import type { EventsPage } from "@/features/updates/types"

const campus = "SUB permanent campus, Kanchan"
const hybrid = "Hybrid, online and on campus"

// Static content until the Laravel endpoint exists; it should return this same EventsPage shape.
// The one list of events: the home page's "Upcoming events" shows the next ones from it, and its
// story list can pick from it (features/home/data/news.ts). Upcoming and past are worked out from each
// event's date (features/updates/dates.ts), so an event moves to "Past events" on its own.
export const eventsPage: EventsPage = {
  intro: {
    eyebrow: "Updates",
    title: "Events",
    summary:
      "Contests, seminars, fairs, courses and campus life at the CSE department. Join what is coming up, or look back at what happened.",
    image: { src: "/images/hero-celebration.jpg" },
  },
  types: [
    { key: "contest", label: "Contest" },
    { key: "seminar", label: "Seminar and workshop" },
    { key: "fair", label: "Fair and festival" },
    { key: "course", label: "Course" },
    { key: "campus", label: "Campus life" },
  ],
  events: [
    {
      id: "iupc-2026",
      type: "contest",
      title: "IUPC 2026",
      text: "Inter university programming contest hosted at SUB. Team registration is open now.",
      venue: campus,
      date: null,
      registrationOpen: true,
      dates: [
        { label: "Registration", text: "Open now" },
        { label: "Contest day", date: null },
      ],
      attachments: [{ name: "[Contest rules]", href: null }],
      action: { label: "Register your team", href: "https://www.iupc.sub.edu.bd" },
    },
    {
      id: "spss-next-batch",
      type: "course",
      title: "Applied Data Analysis with SPSS, next batch",
      text: "A 4 month professional certificate taught by Dr. Md. Masud Rana, with hybrid classes and a capstone project.",
      venue: hybrid,
      date: null,
      dates: [
        { label: "Classes start", date: null },
        { label: "Register by", date: null },
      ],
      action: { label: "See the course", href: programLinks.certificate },
    },
    {
      id: "alumni-reunion",
      type: "campus",
      title: "Alumni Reunion of CSE",
      text: "Graduates of every batch come back to campus to reconnect with teachers and friends.",
      venue: campus,
      date: null,
      dates: [
        { label: "Event date", date: null },
        { label: "Published", date: null },
      ],
    },
    {
      id: "upcoming-seminar",
      type: "seminar",
      title: "[Upcoming seminar or workshop]",
      text: "[One line about the session and who it is for.]",
      venue: "[Venue]",
      date: null,
      dates: [{ label: "Event date", text: "[Date and time]" }],
      attachments: [{ name: "[Session poster]", href: null }],
    },
    {
      id: "notre-dame-college-session",
      type: "seminar",
      title: "Special academic session for Notre Dame College students",
      text: "CSE teachers led a session on AI, machine learning and computational biology for more than 150 students.",
      venue: "Notre Dame College, Dhaka",
      date: "2026-10-14",
      dates: [],
    },
    {
      id: "prism-ai-2026",
      type: "fair",
      title: "PRISM AI Creative Awards 2026",
      text: "Campus activation by the CSE department and SUB Innovation Club, with a seminar on the future of AI creativity.",
      venue: campus,
      date: "2026-09-25",
      dates: [],
    },
    {
      id: "champions-league-auction",
      type: "campus",
      title: "CSE Champions League 2.6 player auction",
      text: "The department football league opened with captains bidding for their players.",
      venue: campus,
      date: "2026-08-30",
      dates: [],
    },
    {
      id: "orientation-summer-2026",
      type: "campus",
      title: "Summer 2026 orientation: CSE 70th and DSE 1st batch",
      text: "New students met their teachers and classmates.",
      venue: campus,
      date: "2026-07-29",
      dates: [],
    },
    {
      id: "data-science-club-launch",
      type: "campus",
      title: "SUB Data Science Club launch",
      text: "The new club opened with university leaders, teachers and data science students.",
      venue: campus,
      date: "2026-07-24",
      dates: [],
    },
    {
      id: "spss-first-class",
      type: "course",
      title: "SPSS certificate course, first class",
      text: "The professional certificate in applied data analysis began, online and on campus.",
      venue: hybrid,
      date: "2026-07-17",
      dates: [],
      attachments: [{ name: "[Course outline]", href: null }],
    },
    {
      id: "batch-69-orientation",
      type: "campus",
      title: "Batch 69 orientation and batch 60 farewell",
      text: "The department welcomed new students and said goodbye to a graduating batch.",
      venue: campus,
      date: "2026-05-10",
      dates: [],
    },
    {
      id: "tech-carnival-2-6",
      type: "fair",
      title: "CSE Tech Carnival 2.6",
      text: "A day of technology, innovation, music and student projects on the main field.",
      venue: campus,
      date: "2026-02-01",
      dates: [],
    },
  ],
  cta: {
    title: "Want to run an event with CSE?",
    subtitle: "Clubs, companies and schools can partner with the department on contests, talks and workshops.",
    primary: { label: "Email the department", href: `mailto:${contact.officeEmail}` },
  },
}
