import {
  Bell,
  BookText,
  Calendar,
  Clock,
  FlaskConical,
  FolderCode,
  GraduationCap,
  IdCard,
  Info,
  Users,
  Image as ImageIcon,
  Monitor,
  Newspaper,
  Phone,
  Target,
  type LucideIcon,
} from "lucide-react"

import { withoutPlaceholders } from "@/lib/placeholders"

// Public, build-time values. NEXT_PUBLIC_* must be referenced literally so Next can inline them.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")

export const siteConfig = {
  name: "Department of CSE",
  shortName: "CSE",
  description:
    "Undergraduate and graduate programs in computer science, data science and machine learning at State University of Bangladesh.",
  url: siteUrl,
  locale: "en_US",
} as const

export const links = {
  /** Our admission page (/admission): every "Apply now" on the site leads here. */
  admission: "/admission",
  /** SUB's online application form (the Apply button on the admission roadmap). */
  apply: "http://119.148.8.225:8070/Default.aspx",
  calendar: "https://sub.ac.bd/calender",
  portal: "http://119.148.8.225:8071/apps/",
  hotline: "tel:16665",
  journal: "https://sub.edu.bd/journal/index.php/jsub",
} as const

// Header/footer links show on every page, so home sections are linked as "/#id", not "#id".
export type Link = { label: string; href: string }

export const utilityLinks: { left: Link[]; right: Link[] } = {
  left: [
    { label: "Notices", href: "/notices" },
    { label: "Academic calendar", href: links.calendar },
  ],
  right: [
    { label: "Hotline 16665", href: links.hotline },
    { label: "Student Portal", href: links.portal },
  ],
}

// ── Main navigation + mega menus ────────────────────────────────────────────

export type MegaCard = { title: string; meta: string; href: string; image: string; imagePosition?: string }
export type MegaLink = { title: string; meta: string; href: string; icon: LucideIcon }
/** A featured event card shown above a menu's links (and at the top of the mobile menu). */
export type MegaPromo = { eyebrow: string; title: string; meta: string; href: string; tone: "conference" | "iupc" }

export type NavItem = {
  label: string
  href: string
  menu?: {
    title: string
    description: string
    cta: Link
    promos?: MegaPromo[]
  } & ({ layout: "cards"; items: MegaCard[] } | { layout: "links"; items: MegaLink[] })
}

// Program pages (/courses/[slug]); the slugs are set in features/courses/data.
export const programLinks = {
  bscCse: "/courses/bsc-in-cse",
  bscData: "/courses/bsc-in-data-science",
  mscData: "/courses/msc-in-data-science-and-ml",
  certificate: "/courses/certificate-in-data-analysis",
}

// The About section's pages (app/(site)/about, facilities, gallery).
export const aboutLinks = {
  about: "/about",
  facilities: "/facilities",
  gallery: "/gallery",
}

// The People section's pages (app/(site)/faculty, staff, alumni).
export const peopleLinks = {
  faculty: "/faculty",
  staff: "/staff",
  alumni: "/alumni",
}

// The Updates section's pages (app/(site)/news, events, notices, conference, iupc). Stories open at
// /news/[slug].
export const updateLinks = {
  news: "/news",
  events: "/events",
  notices: "/notices",
  conference: "/conference",
  iupc: "/iupc",
}

// The department's flagship events: the conference is featured in the Research menu, IUPC in the Updates
// menu, and both at the top of the mobile menu. A promo whose text still has a [placeholder] is hidden.
const conferencePromos: MegaPromo[] = withoutPlaceholders<MegaPromo[]>([
  {
    eyebrow: "Call for papers",
    title: "CSE Conference 2027",
    meta: "At SUB, Kanchan",
    href: updateLinks.conference,
    tone: "conference",
  },
])
const iupcPromos: MegaPromo[] = withoutPlaceholders<MegaPromo[]>([
  {
    eyebrow: "Registration open",
    title: "SUB IUPC 2027",
    meta: "Contest day 16 Jan 2027",
    href: updateLinks.iupc,
    tone: "iupc",
  },
])
export const eventPromos: MegaPromo[] = [...conferencePromos, ...iupcPromos]

// The Research section's pages (app/(site)/research). Areas open at /research/[slug], labs at
// /research/labs/[slug].
export const researchLinks = {
  labs: "/research/labs",
  areas: "/research",
  projects: "/research/projects",
}

export const mainNav: NavItem[] = [
  {
    label: "About",
    href: aboutLinks.about,
    menu: {
      title: "About CSE",
      description:
        "The Department of Computer Science and Engineering, part of the School of Science and Technology at SUB.",
      cta: { label: "About the department", href: aboutLinks.about },
      layout: "links",
      items: [
        { title: "About CSE", meta: "Who we are and what we do", href: aboutLinks.about, icon: Info },
        {
          title: "Mission and vision",
          meta: "What guides the department",
          href: `${aboutLinks.about}#mission`,
          icon: Target,
        },
        {
          title: "History",
          meta: "How the department started and grew",
          href: `${aboutLinks.about}#history`,
          icon: Clock,
        },
        { title: "Facilities", meta: "Labs, classrooms and resources", href: aboutLinks.facilities, icon: Monitor },
        { title: "Gallery", meta: "Photos from campus life", href: aboutLinks.gallery, icon: ImageIcon },
        { title: "Contact", meta: "Office, email and phone", href: `${aboutLinks.about}#contact`, icon: Phone },
      ],
    },
  },
  {
    label: "B.Sc.",
    href: "/#programs",
    menu: {
      title: "Undergraduate programs",
      description: "Four year degrees with hands-on labs and electives in 8 specialization areas.",
      cta: { label: "Compare programs", href: "/#programs" },
      layout: "cards",
      items: [
        {
          title: "B.Sc. in Computer Science and Engineering",
          meta: "4 years, 140 credits",
          href: programLinks.bscCse,
          image: "/images/lab.jpg",
        },
        {
          title: "B.Sc. in Data Science and Engineering",
          meta: "4 years, 140 credits",
          href: programLinks.bscData,
          image: "/images/project-showcase.jpg",
          imagePosition: "60% 30%",
        },
      ],
    },
  },
  {
    label: "M.Sc.",
    href: "/#programs",
    menu: {
      title: "Graduate and professional",
      description: "Advanced study in data science and machine learning, plus a short professional course.",
      cta: { label: "All programs", href: "/#programs" },
      layout: "cards",
      items: [
        {
          title: "M.Sc. in Data Science and Machine Learning",
          meta: "1.5 years, 40 credits",
          href: programLinks.mscData,
          image: "/images/campus.jpg",
        },
        {
          title: "Professional certificate in data analysis",
          meta: "4 months, hybrid",
          href: programLinks.certificate,
          image: "/images/friends.jpg",
        },
      ],
    },
  },
  {
    label: "Research",
    href: researchLinks.labs,
    menu: {
      title: "Research",
      description: "Labs where CSE faculty and students work on AI, security, data science, IoT and software.",
      cta: { label: "Explore research labs", href: researchLinks.labs },
      promos: conferencePromos,
      layout: "links",
      items: [
        {
          title: "Research labs",
          meta: "Labs, their people and projects",
          href: researchLinks.labs,
          icon: FlaskConical,
        },
        { title: "Journal of SUB", meta: "Faculty and student research", href: links.journal, icon: BookText },
        { title: "Student projects", meta: "Thesis and capstone work", href: researchLinks.projects, icon: FolderCode },
      ],
    },
  },
  {
    label: "People",
    href: peopleLinks.faculty,
    menu: {
      title: "People",
      description: "The teachers, staff and graduates of CSE at SUB.",
      cta: { label: "Meet our faculty", href: peopleLinks.faculty },
      layout: "links",
      items: [
        { title: "Faculty", meta: "Meet our teachers", href: peopleLinks.faculty, icon: Users },
        { title: "Staff", meta: "Officers and lab staff", href: peopleLinks.staff, icon: IdCard },
        { title: "Alumni", meta: "Where our graduates work", href: peopleLinks.alumni, icon: GraduationCap },
      ],
    },
  },
  {
    label: "Updates",
    href: updateLinks.news,
    menu: {
      title: "Updates",
      description: "News, events, contests, the conference and notices from the department.",
      cta: { label: "See all news", href: updateLinks.news },
      promos: iupcPromos,
      layout: "links",
      items: [
        { title: "News", meta: "Stories and achievements", href: updateLinks.news, icon: Newspaper },
        { title: "Events", meta: "Upcoming and past events", href: updateLinks.events, icon: Calendar },
        { title: "Notices", meta: "Exams, routines and admission", href: updateLinks.notices, icon: Bell },
      ],
    },
  },
]

/** Extra links shown under the groups in the mobile drawer. */
export const mobileExtraLinks: Link[] = [
  { label: "Notices", href: updateLinks.notices },
  { label: "Academic calendar", href: links.calendar },
  { label: "Student Portal", href: links.portal },
  { label: "Hotline 16665", href: links.hotline },
]

// ── Footer ──────────────────────────────────────────────────────────────────

export const contact = {
  address: "Department of CSE, State University of Bangladesh, 696 Kendua, Kanchan, Rupganj, Narayanganj, Dhaka-1461",
  hotline: { label: "Hotline 16665", href: links.hotline },
  email: "info@sub.edu.bd",
  officeEmail: "cse@sub.edu.bd",
  officePhone: "09606782338 ext. 212",
  mapsUrl: "https://maps.google.com/?q=State+University+of+Bangladesh",
  whatsapp: { number: "01766662992", href: "https://wa.me/8801766662992" },
}

export const socials = {
  facebook: "https://www.facebook.com/subedubd",
  linkedin: "https://www.linkedin.com/school/state-university-of-bangladesh/",
  youtube: "https://youtube.com/@sub_edu_bd",
  instagram: "https://www.instagram.com/sub.ac.bd/",
}

export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: "Academics",
    links: [
      { label: "Programs", href: "/#programs" },
      { label: "Curriculum and syllabus", href: `${programLinks.bscCse}#courses` },
      { label: "Class routine", href: updateLinks.notices },
      { label: "Exam schedule", href: updateLinks.notices },
      { label: "Academic calendar", href: links.calendar },
    ],
  },
  {
    title: "Admission",
    links: [
      { label: "How to apply", href: `${links.admission}#roadmap` },
      { label: "Tuition fees", href: "https://sub.ac.bd/tuition-fee" },
      { label: "Scholarships and waivers", href: "https://sub.ac.bd/scholarship-&-waiver" },
      { label: "Admission FAQ", href: `${links.admission}#faq` },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Faculty", href: peopleLinks.faculty },
      { label: "Staff", href: peopleLinks.staff },
      { label: "Alumni", href: peopleLinks.alumni },
      { label: "Research labs", href: researchLinks.labs },
      { label: "Student projects", href: researchLinks.projects },
    ],
  },
  {
    title: "Students",
    links: [
      { label: "Notices", href: updateLinks.notices },
      { label: "News", href: updateLinks.news },
      { label: "Events", href: updateLinks.events },
      { label: "Clubs", href: "/#life" },
      { label: "Student Portal", href: links.portal },
      { label: "LMS", href: "http://119.148.8.225:8071/moodle/" },
    ],
  },
]

// ── Admission call to action (bottom of home and program pages) ─────────────

export const admissionCta = {
  title: "Spring 2027 admission is open",
  subtitle: "Questions about admission? Talk to us directly.",
  actions: [
    { label: "Apply now", href: links.admission, variant: "white" },
    { label: "WhatsApp", href: contact.whatsapp.href, variant: "outline-light" },
    { label: "Call 16665", href: links.hotline, variant: "outline-light" },
  ],
} as const
