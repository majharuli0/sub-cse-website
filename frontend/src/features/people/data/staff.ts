import type { StaffMember, StaffPage } from "@/features/people/types"

// Static content until the Laravel endpoint exists; it should return this same StaffPage shape.
// The design has no staff yet: replace these placeholders with real names, designations and photos.

const placeholder = (id: string, team: "office" | "lab"): StaffMember => ({
  id,
  name: "[Staff name]",
  team,
  role: "[Designation]",
  tag: team === "office" ? "Department office" : "Computer labs",
})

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
  members: [
    placeholder("office-1", "office"),
    placeholder("office-2", "office"),
    placeholder("office-3", "office"),
    placeholder("lab-1", "lab"),
    placeholder("lab-2", "lab"),
    placeholder("lab-3", "lab"),
    placeholder("lab-4", "lab"),
    placeholder("lab-5", "lab"),
  ],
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
