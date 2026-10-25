import { contact } from "@/config/site"
import type { NewsPage, NewsStoryDetails, NewsStoryPage } from "@/features/updates/types"

// Static content until the Laravel endpoints exist: a list endpoint should return this same NewsPage
// shape, and a story endpoint NewsStoryDetails. The one list of stories: the home page's "News and
// events" section picks from it (features/home/data/news.ts).
export const newsPage: NewsPage = {
  intro: {
    eyebrow: "Updates",
    title: "News and achievements",
    summary:
      "Stories from the Department of Computer Science and Engineering: student success, new programs, clubs, contests and life on campus.",
    image: { src: "/images/innovation-hub.jpg" },
  },
  categories: [
    { key: "news", label: "Department news", tone: "primary" },
    { key: "ach", label: "Achievements", badge: "Achievement", tone: "warm" },
    { key: "media", label: "In the media", tone: "accent" },
  ],
  stories: [
    {
      slug: "notre-dame-college-session",
      category: "news",
      date: "2026-10-14",
      title: "CSE teachers lead a special session for 150+ Notre Dame College students",
      excerpt:
        "Three CSE faculty members asked “Can a computer predict a human face from a drop of blood?” in a session on AI, machine learning and computational biology.",
      source:
        "https://www.sub.ac.bd/event/ntr-dem-klejer-150-sikshartheer-upsthitite-sub-cse-bivager-bisesh-ozakademik-sesn",
    },
    {
      slug: "ieee-compas-2026",
      category: "ach",
      date: "2026-10-10",
      title: "CSE students present research at IEEE COMPAS 2026",
      excerpt:
        "Md. Modabbir Hossain Mahin and Tarannum Tasnim of batch 61 presented papers at the conference hosted by the University of Dhaka, where Dr. Shah Mostafa Khaled chaired a session.",
      source:
        "https://www.sub.ac.bd/event/dhaka-biswbidzalz-ieee-compas-2026-e-sub-cse-sikshartheeder-gbeshnaptr-upsthapn-oo-saflz",
    },
    {
      slug: "prism-ai-2026",
      category: "news",
      date: "2026-09-25",
      title: "PRISM AI Creative Awards 2026 comes to SUB",
      excerpt:
        "Campus activation by the CSE department and SUB Innovation Club, with a seminar on the future of AI creativity.",
      image: { src: "/images/campus.jpg", alt: "The SUB permanent campus in Kanchan", position: "center 40%" },
      source: "https://www.sub.ac.bd/event/prism-ai-2026-hits-sub-creativity-ai-and-next-gen-innovation",
    },
    {
      slug: "innovation-hub-2026",
      category: "news",
      date: null,
      title: "SUB CSE students take part in Innovation Hub 2026",
      excerpt:
        "Students presented their innovations at the SUB booth, joined by Professor Dr. Sharmin Parveen of the CSE department.",
      image: { src: "/images/innovation-hub.jpg", alt: "SUB booth at Innovation Hub 2026", position: "center 40%" },
      source: "https://www.sub.ac.bd/event",
    },
    {
      slug: "champions-league-2-6",
      category: "news",
      date: "2026-08-30",
      title: "CSE Champions League 2.6 starts with its first player auction",
      excerpt:
        "The department’s football competition becomes a full league this year, opening with captains bidding for their players.",
      source: "https://www.sub.ac.bd/event/cse-champions-league-26-the-league-era-begins",
    },
    {
      slug: "orientation-summer-2026",
      category: "news",
      date: "2026-07-29",
      title: "CSE welcomes its 70th batch and the first DSE batch",
      excerpt:
        "New B.Sc. in CSE and B.Sc. in Data Science and Engineering students joined the Summer 2026 orientation.",
      source:
        "https://www.sub.ac.bd/event/state-university-of-bangladesh-welcomes-cse-70th-batch-and-dse-1st-batch-in-summer-2026-orientation",
    },
    {
      slug: "data-science-club",
      category: "news",
      date: "2026-07-24",
      title: "CSE launches the SUB Data Science Club",
      excerpt:
        "A new club for students into data science, AI and emerging technologies, with hands-on sessions, talks and contests.",
      source:
        "https://www.sub.ac.bd/event/sub-computer-science-department-officially-launches-the-sub-data-science-club",
    },
    {
      slug: "bsc-data-science-launch",
      category: "news",
      date: "2026-06-07",
      title: "CSE launches B.Sc. in Data Science and Engineering",
      excerpt: "The department welcomed the first students of its new undergraduate degree in data science.",
      source: "https://www.sub.ac.bd/event/a-new-journey-begins-sub-cse-launches-bsc-in-data-science-and-engineering",
    },
    {
      slug: "batch-69-orientation",
      category: "news",
      date: "2026-05-10",
      title: "Batch 69 orientation and batch 60 farewell",
      excerpt: "The department welcomed batch 69 and said goodbye to batch 60.",
      source:
        "https://www.sub.ac.bd/event/welcoming-the-future-honoring-the-past-cse-department-celebrates-batch-69-orientation-and-batch-60-farewell",
    },
    {
      slug: "tech-carnival-2-6",
      category: "news",
      date: "2026-02-01",
      title: "CSE Tech Carnival 2.6: the future of technology and innovation",
      excerpt: "Colors, music and student projects on the main field, with students and teachers celebrating together.",
      image: {
        src: "/images/tech-carnival-colors.jpg",
        alt: "Students throwing colors during the CSE Tech Carnival",
        position: "45% 70%",
      },
      source: "https://www.sub.ac.bd/event/cse-tech-carnival-26-future-of-technology-innovation",
    },
    {
      slug: "award",
      category: "ach",
      date: null,
      title: "[Contest result or award title]",
      excerpt: "[One line on who won what, and where.]",
    },
    {
      slug: "media-1",
      category: "media",
      date: null,
      title: "[Headline about CSE in the press]",
      excerpt: "[Newspaper or channel name]",
    },
    {
      slug: "media-2",
      category: "media",
      date: null,
      title: "[Headline about CSE in the press]",
      excerpt: "[Newspaper or channel name]",
    },
  ],
  cta: {
    title: "Have news to share?",
    subtitle: "Send stories, photos and contest results to the department office.",
    primary: { label: "Email the department", href: `mailto:${contact.officeEmail}` },
  },
  placeholders: {
    body: [
      "[Full story, paragraph 1. Say what happened, when and where, and who from the CSE department took part.]",
      "[Paragraph 2. Add details, results or quotes from students and teachers.]",
      "[Paragraph 3. Explain why it matters for CSE students, and what comes next.]",
    ],
    gallery: 3,
  },
}

// Keyed by story slug. No story has its full text yet; add `body` and `gallery` here as they arrive.
const details: Record<string, NewsStoryDetails> = {}

export function getNewsStory(slug: string): NewsStoryPage | undefined {
  const story = newsPage.stories.find((item) => item.slug === slug)
  return story && { ...story, ...details[story.slug] }
}
