import { Globe, Lightbulb, Sparkles } from "lucide-react"

import type { MissionPillar, ResearchCard } from "@/features/home/types"
import { aboutLinks, peopleLinks, programLinks } from "@/config/site"

export const glanceStats = [
  { value: "800+", label: "Current students", tone: "warm" },
  { value: "2,000+", label: "Graduates", tone: "indigo" },
] as const

// The research topics above the cards are the research areas (features/research/data/areas.ts).
export const researchFeatured: ResearchCard = {
  tag: "Research focus",
  title: "Computer vision and large language models",
  meta: "Led by Muhammad Masud Tarek, Associate Professor and Chairman (Acting), with work in data analysis and deep learning.",
  href: `${peopleLinks.faculty}/muhammad-masud-tarek`,
}

export const researchCards: ResearchCard[] = [
  {
    tag: "Research focus",
    title: "Blockchain and network security",
    meta: "Dr. Md. Shohidul Islam",
    href: `${peopleLinks.faculty}/md-shohidul-islam`,
  },
  {
    tag: "Labs",
    title: "Machine learning, big data and NLP labs",
    meta: "One computer for every student",
    href: programLinks.mscData,
  },
]

export const vision = {
  before: "To play a leading role in higher education by producing ",
  highlight: "intelligent, skilled global citizens",
  after: " with an agile mindset and cutting edge knowledge.",
  link: { label: "Read the full vision and mission", href: `${aboutLinks.about}#mission` },
}

export const missionPillars: MissionPillar[] = [
  {
    icon: Lightbulb,
    title: "Inspire curiosity",
    description: "A challenging academic environment that pushes students to ask better questions.",
  },
  {
    icon: Sparkles,
    title: "Encourage creativity",
    description: "Room to build, experiment and turn ideas into working projects.",
  },
  {
    icon: Globe,
    title: "Ready for society and industry",
    description: "Graduates who respond to the changing needs of the country and the world.",
  },
]

export const aboutCse = {
  eyebrow: "School of Science and Technology",
  title: "More about CSE",
  body: "One of the major academic units of State University of Bangladesh. Classes focus on hands-on training, with labs for machine learning, data analytics, big data and cloud computing.",
  links: [
    { label: "Mission and vision", href: `${aboutLinks.about}#mission` },
    { label: "Chairman's message", href: `${aboutLinks.about}#chairman` },
    { label: "History", href: `${aboutLinks.about}#history` },
    { label: "Facilities", href: aboutLinks.facilities },
  ],
}
