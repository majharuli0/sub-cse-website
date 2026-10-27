import { contact } from "@/config/site"
import type { ProjectsPage } from "@/features/research/types"

// Static content until the Laravel endpoint exists; it should return this same ProjectsPage shape.
// `area` is a research area slug (features/research/data/areas.ts), which the area filter reads.
export const projectsPage: ProjectsPage = {
  intro: {
    eyebrow: "Research",
    title: "Student projects",
    summary: "Theses, capstone projects, research papers and contest work by CSE students.",
    image: { src: "/images/project-showcase.jpg" },
  },
  types: [
    { key: "thesis", label: "Thesis" },
    { key: "capstone", label: "Capstone project" },
    { key: "paper", label: "Research paper", highlight: true },
    { key: "contest", label: "Contest project", highlight: true },
    { key: "course", label: "Course project" },
  ],
  projects: [
    {
      id: "ieee-compas-2026",
      type: "paper",
      area: "ai-and-machine-learning",
      year: "2026",
      title: "[Paper title]",
      summary:
        "Research paper presented at IEEE COMPAS 2026, the 3rd International Conference on Computing, Applications and Systems, organized by the University of Dhaka. [Add a two line summary of the paper.]",
      team: "Md. Modabbir Hossain Mahin and Tarannum Tasnim, batch 61",
      supervisor: "[Supervisor]",
      presentedAt: "IEEE COMPAS 2026, University of Dhaka",
      links: [{ label: "[Paper link]", href: null }],
    },
    {
      id: "innovation-hub-2026",
      type: "contest",
      area: "iot-and-robotics",
      year: "2026",
      title: "[Project shown at Innovation Hub 2026]",
      summary:
        "Student innovation presented at the SUB booth at Innovation Hub 2026. [Add what it does and who it helps.]",
      team: "[Student names]",
      supervisor: "Professor Dr. Sharmin Parveen",
      presentedAt: "Innovation Hub 2026",
    },
    {
      id: "thesis-data-science",
      type: "thesis",
      area: "data-science-and-bioinformatics",
      year: "[Year]",
      title: "[Thesis title]",
      summary: "[Two line summary: the problem, the method and the main result.]",
      team: "[Student names], batch [No.]",
      supervisor: "[Supervisor]",
      links: [{ label: "[Thesis PDF]", href: null }],
    },
    {
      id: "capstone-software",
      type: "capstone",
      area: "software-engineering",
      year: "[Year]",
      title: "[Capstone project title]",
      summary: "[Two line summary: what the team built and for whom.]",
      team: "[Student names], batch [No.]",
      supervisor: "[Supervisor]",
      links: [
        { label: "[Code]", href: null },
        { label: "[Demo]", href: null },
      ],
    },
    {
      id: "thesis-security",
      type: "thesis",
      area: "cyber-security-and-blockchain",
      year: "[Year]",
      title: "[Thesis title]",
      summary: "[Two line summary: the problem, the method and the main result.]",
      team: "[Student names], batch [No.]",
      supervisor: "[Supervisor]",
    },
    {
      id: "course-ai",
      type: "course",
      area: "ai-and-machine-learning",
      year: "[Year]",
      title: "[Course project title]",
      summary: "[Two line summary.]",
      team: "[Student names]",
      supervisor: "[Course teacher]",
    },
  ],
  submit: {
    title: "Share your project",
    text: "Finished a thesis, capstone or contest project? Send the title, team, supervisor and links to the CSE office to have it listed here.",
    link: { label: "Submit a project", href: `mailto:${contact.officeEmail}` },
  },
  cta: {
    title: "Spring 2027 admission is open",
    subtitle: "Study and research with CSE. Questions about admission? Talk to us directly.",
  },
}
