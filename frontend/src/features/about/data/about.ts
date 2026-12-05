import { contact, links, programLinks } from "@/config/site"
import type { AboutPage } from "@/features/about/types"

// Static content until the Laravel endpoint exists; it should return this same AboutPage shape.
// Values in [brackets] are placeholders the department still has to supply.
export const aboutPage: AboutPage = {
  intro: {
    eyebrow: "About the department",
    title: "About CSE at SUB",
    summary:
      "The Department of Computer Science and Engineering teaches computing by building, in modern labs at the SUB campus in Kanchan.",
    actions: [
      { label: "Explore B.Sc. in CSE", href: programLinks.bscCse },
      { label: "Contact the department", href: "#contact" },
    ],
    image: { src: "/images/lab.jpg", alt: "CSE faculty and students in a SUB computer lab" },
    facts: [
      { label: "Department founded", value: "[Year]" },
      { label: "Programs", value: "4" },
      { label: "Faculty members", value: "15" },
      { label: "Students", value: "800+" },
      { label: "Graduates", value: "2,000+" },
    ],
  },
  apply: { label: "Apply now", href: links.admission },
  overview: {
    eyebrow: "Who we are",
    title: "A department that learns by building",
    paragraphs: [
      "The Department of Computer Science and Engineering is part of the School of Science and Technology at State University of Bangladesh. We offer undergraduate and graduate programs in computer science, data science and machine learning, plus short professional courses.",
      "Classes are hands-on. Students learn in multimedia classrooms and well-equipped computer labs, and take part in programming contests, clubs and innovation fairs. Since SUB moved to its permanent campus in Kanchan in 2018, the department has grown with it.",
    ],
    media: {
      image: {
        src: "/images/project-showcase.jpg",
        alt: "A student presenting his project to CSE faculty",
        position: "60% 30%",
      },
    },
    highlights: [
      { icon: "lab", title: "Hands-on labs", description: "One computer for every student in our labs." },
      {
        icon: "specialize",
        title: "Specialize your way",
        description: "Electives in 8 areas, from AI to game development.",
      },
      { icon: "project", title: "Learn by doing", description: "Contests, clubs, fairs and a final year project." },
    ],
  },
  mission: {
    vision: {
      label: "Our vision",
      before: "To play a leading role in higher education by producing ",
      highlight: "intelligent and skilled global citizens",
      after: " enriched with an agile mindset and cutting edge knowledge.",
      note: "The vision and mission of State University of Bangladesh guide our department.",
    },
    mission: {
      label: "Our mission",
      items: [
        "Provide a challenging academic environment that inspires intellectual and artistic curiosity and creativity.",
        "Strengthen SUB's place on the global map of research and education.",
        "Make our graduates responsive to the ever-changing needs of society.",
        "Create an environment that prepares graduates to enter industry with the right skills.",
      ],
    },
  },
  chairman: {
    eyebrow: "Message from the chairman",
    photo: { placeholder: "Chairman, Muhammad Masud Tarek" },
    quote:
      "[Chairman's welcome message, first paragraph: a warm welcome to students and visitors, and what makes CSE at SUB special.]",
    paragraphs: [
      "[Second paragraph: the department's focus on hands-on learning, research and industry readiness.]",
      "[Third paragraph: an invitation to visit the campus or get in touch.]",
    ],
    name: "Muhammad Masud Tarek",
    role: "Associate Professor and Chairman (Acting), Department of CSE",
  },
  history: {
    title: "Our journey",
    subtitle: "Key moments for SUB and the CSE department.",
    milestones: [
      {
        year: "2002",
        title: "SUB is founded",
        body: "State University of Bangladesh is established under the Private University Act 1992, as amended in 1998.",
      },
      {
        year: "[Year]",
        title: "The CSE department begins",
        body: "The first batch of computer science students joins the department.",
        media: { placeholder: "First CSE batch or early department photo" },
      },
      {
        year: "2018",
        title: "A permanent campus in Kanchan",
        body: "SUB moves its academic activities to the permanent campus in Kanchan, South Purbachal.",
        media: { image: { src: "/images/campus.jpg", alt: "A permanent campus in Kanchan" } },
      },
      {
        year: "[Year]",
        title: "M.Sc. in Data Science and Machine Learning",
        body: "CSE launches its graduate program in data science and machine learning.",
      },
      {
        year: "[Year]",
        title: "B.Sc. in Data Science and Engineering",
        body: "A second undergraduate degree joins B.Sc. in CSE.",
      },
      {
        year: "2026",
        title: "Contests, fairs and awards",
        body: "CSE hosts IUPC 2026 and the PRISM AI Creative Awards, and students exhibit at Innovation Hub 2026.",
        media: { image: { src: "/images/hero-celebration.jpg", alt: "Contests, fairs and awards" } },
      },
    ],
    note: "[More milestones to add: first graduating batch, new labs, major awards, partnerships]",
  },
  contact: {
    title: "Contact and visit",
    subtitle: "We are happy to help with admission, academic or general questions.",
    rows: [
      {
        icon: "mail",
        label: "CSE office",
        lines: [
          { text: contact.officeEmail, href: `mailto:${contact.officeEmail}` },
          { text: "09606782338, ext. 212" },
        ],
      },
      {
        icon: "phone",
        label: "Admission hotline",
        lines: [{ text: "16665", href: links.hotline }, { text: `WhatsApp: ${contact.whatsapp.number}` }],
      },
      {
        icon: "pin",
        label: "Address",
        lines: [{ text: "State University of Bangladesh, 696 Kendua, Kanchan, Rupganj, Narayanganj, Dhaka-1461" }],
      },
      { icon: "clock", label: "Office hours", lines: [{ text: "[Office days and hours]" }] },
    ],
    directions: { label: "Get directions", href: contact.mapsUrl },
    map: { placeholder: "Map of the SUB campus in Kanchan, or a photo of the campus entrance" },
  },
}
