import { course } from "@/features/courses/data/shared"
import type { Course } from "@/features/courses/types"
import { contact } from "@/config/site"

export const certificateDataAnalysis: Course = {
  slug: "certificate-in-data-analysis",
  title: "Applied Data Analysis and Research with IBM SPSS",
  shortTitle: "Professional certificate",
  level: "Short course",
  summary:
    "A 4 month professional certificate for anyone who works with data. Go from research design to a finished report, analyzing real survey data in SPSS.",
  image: { src: "/images/friends.jpg", alt: "Students working together on campus", position: "50% 55%" },
  apply: {
    label: "Register now",
    href: "https://sub.ac.bd/program/Professional%20Certification%20Course/professional-certification-course",
  },
  secondaryAction: { label: "Ask on WhatsApp", href: contact.whatsapp.href },
  facts: [
    { label: "Duration", value: "4 months" },
    { label: "2 hours each", value: "15 classes" },
    { label: "Online and on campus", value: "Hybrid" },
    { label: "Fee for students", value: "3,000 BDT" },
    { label: "After the final exam", value: "Certificate" },
  ],
  sectionLabels: { curriculum: "Assessment", courses: "Classes", electives: "Capstone", requirements: "Fees" },
  overview: {
    title: "Course overview",
    body: "Offered by the CSE department, the course teaches research methods and quantitative analysis from the ground up. You design a study, build a questionnaire, collect and clean data, then run descriptive statistics, t-tests, ANOVA, non-parametric tests, correlation, regression and factor analysis. Each class mixes a lecture with hands-on lab work in IBM SPSS, Google Forms and Excel, and you finish with a capstone project and an APA style report.",
    highlights: [
      {
        icon: "people",
        title: "Taught by Dr. Md. Masud Rana",
        description: "Assistant Professor, Department of CSE, SUB.",
      },
      {
        icon: "chart",
        title: "Hands-on with SPSS",
        description: "Every class pairs a lecture with lab work on real data.",
      },
      {
        icon: "certificate",
        title: "Earn a certificate",
        description: "Pass the final exam and receive it at a closing ceremony.",
      },
    ],
  },
  credits: {
    title: "How the certificate is assessed",
    subtitle: "A final exam in Class 15 covers three parts, 100 marks in total.",
    note: "Bring your capstone report to Class 15. It counts for a quarter of your marks.",
    unit: "marks",
    split: [
      { label: "Practical SPSS test", credits: 45, tone: "primary" },
      { label: "Multiple choice test, 30 questions", credits: 30, tone: "blue" },
      { label: "Final research report", credits: 25, tone: "warm" },
    ],
  },
  curriculum: {
    title: "What you learn, class by class",
    subtitle: "Fifteen classes of 2 hours, from research design to a finished report.",
    unit: "hours",
    legend: [
      { type: "core", label: "Class" },
      { type: "project", label: "Capstone and exam" },
    ],
    terms: [
      {
        label: "All classes",
        heading: "All 15 classes",
        groups: [
          {
            name: "Classes 1 to 5",
            tab: "Classes 1 to 5",
            courses: [
              course("Class 1", "Introduction to research, data analysis and the SPSS interface", 2, "core"),
              course("Class 2", "Research design and identifying variables", 2, "core"),
              course("Class 3", "Questionnaire design, sampling and data collection with Google Forms", 2, "core"),
              course("Class 4", "Data entry, coding and data management", 2, "core"),
              course("Class 5", "Descriptive statistics and data visualization", 2, "core"),
            ],
          },
          {
            name: "Classes 6 to 10",
            tab: "Classes 6 to 10",
            courses: [
              course("Class 6", "Normal distribution and reliability testing with Cronbach’s alpha", 2, "core"),
              course("Class 7", "Parametric tests I: t-tests", 2, "core"),
              course("Class 8", "Parametric tests II: ANOVA", 2, "core"),
              course(
                "Class 9",
                "Non-parametric tests: chi-square, Mann-Whitney, Wilcoxon, Kruskal-Wallis, Friedman",
                2,
                "core"
              ),
              course("Class 10", "Correlation: Pearson, Spearman and partial", 2, "core"),
            ],
          },
          {
            name: "Classes 11 to 15",
            tab: "Classes 11 to 15",
            courses: [
              course("Class 11", "Regression: simple, multiple and hierarchical", 2, "core"),
              course("Class 12", "Factor analysis, mediation and moderation with the PROCESS macro", 2, "core"),
              course("Class 13", "Writing a research report in APA 7th edition", 2, "core"),
              course("Class 14", "Capstone project presentations", 2, "project"),
              course("Class 15", "Review, certification exam and closing", 2, "project"),
            ],
          },
        ],
      },
    ],
  },
  electives: {
    title: "Pick your capstone project",
    subtitle: "Run a full study on one of four topics, then present it in Class 14.",
    options: [
      { code: "Option 1", title: "Social media use and academic performance" },
      { code: "Option 2", title: "Customer satisfaction with mobile financial services" },
      { code: "Option 3", title: "Job satisfaction among university teachers" },
      { code: "Option 4", title: "Adoption of e-government services" },
    ],
  },
  admission: {
    title: "Fees and registration",
    subtitle: "Next batch starts [Date]. Registration closes [Date].",
    requirements: [
      {
        title: "Who can join",
        body: "Students, thesis researchers, faculty, government and NGO staff, health and social science researchers, business analysts, and anyone who wants to learn SPSS. No prerequisites.",
      },
      {
        title: "Course fee",
        body: "Full fee 10,000 BDT. Students pay 3,000 BDT with a 70% scholarship, and professionals 5,000 BDT with a 50% scholarship.",
      },
    ],
    contact: {
      title: "How to register",
      body: "Pay the fee, then fill in the registration form. Your ID number is confirmed within 24 hours.",
      links: [
        { label: "01766-663563", href: "tel:01766663563" },
        { label: `WhatsApp ${contact.whatsapp.number}`, href: contact.whatsapp.href },
      ],
    },
  },
  cta: { title: "Join the next SPSS batch", subtitle: "Questions about the course? Talk to us directly." },
}
