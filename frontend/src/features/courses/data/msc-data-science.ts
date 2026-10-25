import { applyNow, course, elective } from "@/features/courses/data/shared"
import type { Course } from "@/features/courses/types"

export const mscDataScience: Course = {
  slug: "msc-in-data-science-and-ml",
  title: "M.Sc. in Data Science and Machine Learning",
  shortTitle: "M.Sc. in DSML",
  level: "Graduate program",
  summary:
    "A 1.5 year master’s for graduates from any field with a math base. Learn programming, statistics, machine learning and big data, then prove it with a research project.",
  image: { src: "/images/campus.jpg", alt: "The SUB permanent campus in Kanchan", position: "50% 55%" },
  apply: applyNow,
  secondaryAction: { label: "Email the program", href: "mailto:mdml.cse@sub.edu.bd" },
  facts: [
    { label: "Duration", value: "1.5 years" },
    { label: "Credits", value: "40" },
    { label: "Courses", value: "13" },
    { label: "Intakes", value: "Spring and Fall" },
    { label: "Needed to graduate", value: "2.50 CGPA" },
  ],
  sectionLabels: { curriculum: "Credits" },
  overview: {
    body: "Run by the CSE department under the School of Science and Technology, the program takes 3 semesters of 14 class weeks each. Eight core courses cover programming, linear algebra and statistics, regression and forecasting, machine learning, big data, databases and AI. Four electives let you lean toward business, health, research or advanced analytics, and a research project ties it all together. Classes run in labs for machine learning, data analytics, big data, NLP and cloud computing.",
    highlights: [
      {
        icon: "people",
        title: "Open to many backgrounds",
        description: "CSE, statistics, engineering, business, medicine, economics and more.",
      },
      {
        icon: "lab",
        title: "One computer per student",
        description: "A 1:1 computer ratio and about 25 students per teacher.",
      },
      {
        icon: "research",
        title: "Finish with research",
        description: "A 4 credit research project or thesis, at least 112 hours of work.",
      },
    ],
  },
  credits: {
    title: "How the 40 credits are split",
    subtitle: "13 courses: 8 core, 4 electives and 1 research project.",
    note: "14 class weeks per semester. Finish in 1.5 years, or within 3 years at most.",
    unit: "credits",
    split: [
      { label: "Core courses", credits: 24, tone: "primary" },
      { label: "Elective courses", credits: 12, tone: "brand" },
      { label: "Research project or thesis", credits: 4, tone: "indigo" },
    ],
  },
  curriculum: {
    title: "Your course plan",
    subtitle: "Every course in the program, grouped by type.",
    unit: "credits",
    legend: [
      { type: "core", label: "Core" },
      { type: "elective", label: "Elective" },
      { type: "project", label: "Research" },
    ],
    terms: [
      {
        label: "Full program",
        heading: "Full program, 3 semesters",
        groups: [
          {
            name: "Core courses",
            tab: "Core",
            courses: [
              course("MDS-1001", "Programming for Data Science", 3, "core"),
              course("MDS-1003", "Data Wrangling, Visualization and BI Tools", 3, "core"),
              course("MDS-1005", "Linear Algebra and Statistics for Data Science", 3, "core"),
              course("MDS-1007", "Applied Regression Analysis and Time Series Forecasting", 3, "core"),
              course("MDS-1009", "Machine Learning for Data Science", 3, "core"),
              course("MDS-1011", "Big Data Analysis", 3, "core"),
              course("MDS-2023", "Database Management System", 3, "core"),
              course("MDS-2035", "Artificial Intelligence for Data Science", 3, "core"),
            ],
          },
          {
            name: "Electives",
            tab: "Electives",
            courses: [
              elective(1, "Choose from 18 electives"),
              elective(2, "Choose from 18 electives"),
              elective(3, "Choose from 18 electives"),
              elective(4, "Choose from 18 electives"),
            ],
          },
          {
            name: "Research",
            tab: "Research",
            courses: [course("MDS-5000", "Research Project or Thesis", 4, "project")],
          },
        ],
      },
    ],
  },
  electives: {
    title: "Choose your electives",
    subtitle: "Take any 4 of these 18 courses to shape the degree around your goals.",
    note: "Choose any 4",
    areas: [
      {
        key: "gen",
        name: "Elective courses",
        description: "Business, health, research methods and advanced analytics.",
        icon: "ml",
        tone: "purple",
        courses: [
          { code: "MDS-1015", title: "Deep Learning and Natural Language Processing" },
          { code: "MDS-2009", title: "Data Mining and Data Warehousing" },
          { code: "MDS-2021", title: "Multivariate Analysis" },
          { code: "MDS-2011", title: "Advanced Sampling Methods and Statistical Inference" },
          { code: "MDS-2013", title: "Categorical Data Analysis" },
          { code: "MDS-2033", title: "Applied Probability and Simulation Modelling" },
          { code: "MDS-2031", title: "Reliability Analysis" },
          { code: "MDS-2025", title: "Decision Analytics" },
          { code: "MDS-2003", title: "Social Media and Marketing Analysis" },
          { code: "MDS-2005", title: "Econometrics" },
          { code: "MDS-2027", title: "Accounting and Finance for Technology Managers" },
          { code: "MDS-2007", title: "Bioinformatics" },
          { code: "MDS-2015", title: "Biostatistics and Epidemiology" },
          { code: "MDS-2017", title: "Health Informatics" },
          { code: "MDS-2019", title: "Genomic Data Analysis" },
          { code: "MDS-2029", title: "Environmental Data Analysis" },
          { code: "MDS-1013", title: "Spatial Data and Precision Agriculture" },
          { code: "MDS-2001", title: "Research Methodology" },
        ],
      },
    ],
  },
  admission: {
    title: "Admission requirements",
    subtitle: "Admission is open year round for two intakes: Spring (January to June) and Fall (July to December).",
    requirements: [
      {
        title: "Four year degree",
        body: "A 4 year bachelor’s in CSE, statistics, mathematics, science, engineering, medicine, economics, agriculture, business or social science, with at least one 3 credit math course covering linear algebra, complex variables and number systems.",
      },
      {
        title: "Three year degree",
        body: "A 3 year bachelor’s plus a 1 year master’s in one of these subjects, with a CGPA of at least 2.50 out of 4.",
      },
    ],
    contact: {
      title: "Questions?",
      body: "The admission office is also open on Fridays and Saturdays.",
      links: [
        { label: "mdml.cse@sub.edu.bd", href: "mailto:mdml.cse@sub.edu.bd" },
        { label: "01766663563", href: "tel:01766663563" },
      ],
    },
  },
}
