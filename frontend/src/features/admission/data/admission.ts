import { updateLinks } from "@/config/site"
import type { AdmissionPage } from "@/features/admission/types"

const tuitionFees = { label: "Tuition fees", href: "https://sub.ac.bd/tuition-fee" }
const scholarships = { label: "Scholarships and waivers", href: "https://sub.ac.bd/scholarship-&-waiver" }

// Static content until a Laravel endpoint exists. The rules, documents and test details are the same as
// SUB's university-wide admission page (https://sub.ac.bd/admission), keeping only what applies to CSE programs.
// Values in [brackets] are placeholders: they stay hidden until the department fills them in.
export const admissionPage: AdmissionPage = {
  intro: {
    eyebrow: "Admission",
    title: "Your road to CSE at SUB",
    summary:
      "Everything you need to join the Department of Computer Science and Engineering, one step at a time: who can apply, what to prepare and how to get started.",
    facts: [
      { label: "Intakes", value: "Spring and Fall" },
      { label: "Minimum GPA", value: "2.50 in SSC and HSC" },
      { label: "Admission test", value: "Not needed for HSC GPA 4.00+" },
    ],
  },
  welcome: {
    eyebrow: "Welcome from the chairman",
    fallbackEyebrow: "Department of CSE",
    title: "Welcome to CSE at SUB",
    paragraphs: [
      "The Department of Computer Science and Engineering teaches computing by building, in modern labs at the SUB campus in Kanchan.",
      "Choose from undergraduate and graduate programs in computer science, data science and machine learning. This page walks you through admission, from checking that you can apply to your first class.",
    ],
    photo: { placeholder: "Chairman, Muhammad Masud Tarek" },
  },
  programs: {
    title: "Programs you can apply to",
    subtitle: "Pick a program first. Each program page has the full curriculum, credits and fees.",
  },
  roadmap: {
    title: "Your admission roadmap",
    subtitle: "Five stops from where you are today to your first class at CSE.",
    start: "Start here",
    finish: { title: "Welcome to CSE", body: "Your first semester starts here." },
    steps: [
      {
        icon: "eligibility",
        title: "Check that you can apply",
        body: "You need a minimum GPA of 2.50 in both SSC and HSC (separately). If either is below 2.50, you need a total GPA of 6.00.",
        points: [
          "O level: at least 5 subjects with a minimum CGPA of 4.00",
          "A level: at least 2 subjects with a minimum CGPA of 3.50",
        ],
        note: "A GED diploma is not accepted.",
        links: [{ label: "All requirements", href: "#requirements" }],
      },
      {
        icon: "documents",
        title: "Get your documents ready",
        body: "Keep copies of these at hand before you start the application.",
        points: [
          "SSC and HSC mark sheets and certificates",
          "NID or birth certificate",
          "3 soft copies of your photograph",
        ],
        note: "Applying for a master's? Add your bachelor's certificate.",
      },
      {
        icon: "apply",
        title: "Apply online",
        body: "Fill in SUB's online application form and choose your CSE program.",
        links: [{ label: "Apply online", href: "apply" }],
      },
      {
        icon: "test",
        title: "Sit the admission test",
        body: "The admission test is held at the Main Campus (Satmasjid Road). If your HSC GPA is 4.00 to 5.00, you don't need to sit the test.",
        links: [{ label: "Test dates in Notices", href: updateLinks.notices }],
      },
      {
        icon: "enroll",
        title: "Complete admission and start classes",
        body: "Confirm your place with the admission office and join the Spring (January to June) or Fall (July to December) intake.",
        links: [tuitionFees, scholarships],
      },
    ],
  },
  requirements: {
    title: "Admission requirements",
    subtitle: "Who can apply to our programs, and what to bring with you.",
    eligibility: {
      title: "Eligibility criteria",
      groups: [
        {
          title: "B.Sc. programs",
          rules: [
            "Minimum GPA 2.50 in both SSC and HSC (separately).",
            "If a GPA is below 2.50, a total GPA of 6.00 is needed.",
            "O level: at least 5 subjects with a minimum CGPA of 4.00. A level: at least 2 subjects with a minimum CGPA of 3.50.",
          ],
        },
        {
          title: "M.Sc. program",
          rules: [
            "The SSC and HSC requirements above, plus a bachelor's degree with a minimum CGPA of 2.00 or a 2nd division/class, and no 3rd division/class.",
          ],
        },
      ],
      notEligible: "A GED diploma is not accepted for undergraduate or master's admission.",
    },
    documents: {
      title: "Academic documents required",
      items: [
        "SSC and HSC mark sheets and certificates (copies)",
        "SSC, HSC and bachelor's certificates (copies), for master's programs",
        "NID or birth certificate (copy)",
        "3 soft copies of your photograph",
        "Group type documents (1st division, 2nd division, Premier League, National team), if you have them",
      ],
    },
    test: {
      title: "Admission test",
      rows: [
        { label: "Last date of application", value: "[Spring 2027 last date of application]" },
        { label: "Test date", value: "[Spring 2027 admission test date]" },
        { label: "Time", value: "[Admission test time]" },
        { label: "Place", value: "Main Campus (Satmasjid Road)" },
      ],
      note: "No admission test is needed if your HSC GPA is 4.00 to 5.00.",
      link: { label: "See admission notices", href: updateLinks.notices },
    },
  },
  faq: {
    title: "Admission questions",
    subtitle: "Quick answers to what students ask us most.",
    items: [
      {
        question: "Can I apply to CSE?",
        answer:
          "Yes, if you have a minimum GPA of 2.50 in both SSC and HSC (separately), or a total GPA of 6.00 if one of them is below 2.50. With O and A levels, you need at least 5 O level subjects with a minimum CGPA of 4.00 and 2 A level subjects with a minimum CGPA of 3.50. A GED diploma is not accepted.",
      },
      {
        question: "Do I have to sit an admission test?",
        answer:
          "Not if your HSC GPA is 4.00 to 5.00. Everyone else sits the test at the Main Campus (Satmasjid Road). Test dates are published in our notices.",
        links: [{ label: "Admission notices", href: updateLinks.notices }],
      },
      {
        question: "When can I join?",
        answer: "There are two intakes every year: Spring (January to June) and Fall (July to December).",
      },
      {
        question: "Can I apply for a master's degree?",
        answer:
          "Yes. On top of the SSC and HSC requirements, you need a bachelor's degree with a minimum CGPA of 2.00 or a 2nd division/class, and no 3rd division/class.",
      },
      {
        question: "How much does it cost, and are there scholarships?",
        answer:
          "Each program page shows its own fees. SUB's tuition fees page lists every program, and scholarships and waivers are available.",
        links: [tuitionFees, scholarships],
      },
      {
        question: "Who can I talk to?",
        answer:
          "Call the admission hotline on 16665, or contact the CSE office. The admission office is also open on Fridays and Saturdays.",
        links: [
          { label: "cse@sub.edu.bd", href: "mailto:cse@sub.edu.bd" },
          { label: "09606782338, ext. 212", href: "tel:09606782338" },
        ],
      },
    ],
  },
}
