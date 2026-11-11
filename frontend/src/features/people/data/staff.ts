import type { StaffPage } from "@/features/people/types"

// The staff come from Laravel (GET /v1/website/people?type=staff, see api/people.ts); there is no
// static list, so if Laravel can't be reached the page lists no one. The rest (intro, teams used
// only as a fallback, CTA) is static.
export const staffPage: StaffPage = {
  intro: {
    eyebrow: "People",
    title: "Staff",
    summary:
      "The officers and lab staff who keep the department running, from admission and records to the computer labs you learn in.",
    image: { src: "/images/friends.jpg" },
  },
  teams: [
    { value: "office", label: "Department office" },
    { value: "lab", label: "Computer labs" },
  ],
  members: [],
  cta: {
    title: "Need help from the department?",
    subtitle: "Email or call the CSE office. The admission office is also open on Fridays and Saturdays.",
    actions: [
      { label: "Email the office", href: "mailto:cse@sub.edu.bd" },
      { label: "WhatsApp", href: "https://wa.me/8801766662992" },
      { label: "Call 16665", href: "tel:16665" },
    ],
  },
}
