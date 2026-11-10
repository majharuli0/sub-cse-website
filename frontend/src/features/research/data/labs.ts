import { links, researchLinks } from "@/config/site"
import { isPlaceholder } from "@/features/research/data/areas"
import type { LabPaper, LabProject, LabResource, LabStudent, LabsPage, ResearchLab } from "@/features/research/types"

// Static content until the Laravel endpoint exists; it should return this same LabsPage shape.
// Lab names and heads follow the research areas so the layout can be reviewed; faculty come from the
// faculty list by id. Bracketed text ("[Year]") is for the lab head to fill in.

const tarek = "Muhammad Masud Tarek et al. [Journal or conference], [Year]."
const category = "[Q1 to Q4], [Scopus or Web of Science]"

const paper = (title: string, sdgs: number[]): LabPaper => ({ title, cite: tarek, category, sdgs })
const placeholderPaper: LabPaper = {
  title: "[Paper title]",
  cite: "[Authors]. [Journal or conference], [Year].",
  category,
  sdgs: [],
}
const placeholderProject: LabProject = {
  status: "[Status]",
  title: "[Project title]",
  summary: "[Two line summary: the problem, the method and who it helps.]",
  team: "Team: [Names]",
  sdgs: [],
}
const readPaper = { label: "Read the paper", href: "#lab-pubs" }

const students: LabStudent[] = [
  { name: "[Student name]", meta: "Batch [No.], thesis" },
  { name: "[Student name]", meta: "Batch [No.], capstone project" },
  { name: "[Student name]", meta: "Batch [No.], research assistant" },
]
const alumni: LabStudent[] = Array.from({ length: 3 }, () => ({
  name: "[Name]",
  meta: "[Role], [Year] to [Year]",
  now: "Now at [Organization]",
}))

const code: LabResource = {
  type: "Code",
  icon: "code",
  title: "Lab code on GitHub",
  text: "Models and scripts from the lab's published work.",
  action: { label: "View code", href: "#" },
}
const handbook: LabResource = {
  type: "Guide",
  icon: "book",
  title: "New member handbook",
  text: "How the lab works, tools to set up and who to ask.",
  action: { label: "Download PDF", href: "#" },
}
const dataset = (title: string, text: string, label = "Request access"): LabResource => ({
  type: "Dataset",
  icon: "database",
  title,
  text,
  action: { label, href: "#" },
})

const common = {
  established: "[Year]",
  room: "[Room no.], CSE building",
  email: "[Lab email]",
  hours: "[Days and times]",
  updated: "[Date]",
  students,
  alumni,
}

const labs: ResearchLab[] = [
  {
    ...common,
    slug: "cyber-security-and-blockchain",
    name: "Cyber Security and Blockchain Research Lab",
    summary: "Protecting networks, devices and data with secure, intelligent systems.",
    themes: ["security", "iot"],
    icon: "shield",
    tone: "brand",
    recruiting: true,
    overview:
      "The lab studies how to detect and stop attacks on networks and connected devices, and how blockchain can make records harder to tamper with. Faculty and students work together on thesis, capstone and published research.",
    mission: "Make the systems people in Bangladesh rely on harder to attack.",
    vision: "A trusted local centre for security research and training.",
    approach: "Combine machine learning, cryptography and hands-on testing.",
    head: 436,
    headInterests: "Network security, blockchain, intrusion detection",
    faculty: [294],
    areas: [
      {
        title: "Intrusion detection",
        text: "Deep learning models that spot attacks in network traffic.",
        icon: "radar",
      },
      { title: "Blockchain", text: "Tamper-proof records and smart contract security.", icon: "blocks" },
      { title: "Network security", text: "Securing protocols, servers and campus networks.", icon: "lock" },
      { title: "IoT security", text: "Protecting low-power devices and sensor networks.", icon: "chip" },
    ],
    projects: [
      {
        status: "Ongoing",
        title: "Intrusion detection for IoT networks",
        summary:
          "Attention-based deep learning models that flag attacks in IoT traffic, building on the CST-AFNet framework.",
        team: "Team: lab faculty and student researchers",
        link: readPaper,
        sdgs: [9, 16],
      },
      placeholderProject,
    ],
    papers: [
      paper(
        "CST-AFNet: A Dual Attention-based Deep Learning Framework for Intrusion Detection in IoT Networks",
        [9, 16]
      ),
      placeholderPaper,
      placeholderPaper,
    ],
    resources: [
      dataset("[Dataset name]", "[What the data holds and how to cite it.]"),
      code,
      {
        type: "Equipment",
        icon: "monitor",
        title: "Security testbed",
        text: "[Machines, routers and devices members can use.]",
        action: { label: "See list", href: "#" },
      },
      handbook,
    ],
  },
  {
    ...common,
    slug: "ai-and-machine-learning",
    name: "AI and Machine Learning Research Lab",
    summary: "Deep learning, computer vision and language models.",
    themes: ["ai", "data"],
    icon: "brain",
    tone: "purple",
    recruiting: true,
    overview:
      "The lab applies deep learning to images, text and decisions, from medical image analysis to explainable fraud detection. Students join through thesis and capstone work under faculty supervision.",
    mission: "Use AI on problems that matter in Bangladesh, from health to finance.",
    vision: "Research that is accurate, explainable and useful outside the lab.",
    approach: "Start from real data, test carefully and explain every model.",
    head: 44,
    headInterests: "Computer vision, medical image analysis, explainable AI",
    faculty: [294, 428, 349, 393],
    areas: [
      { title: "Computer vision", text: "Recognising objects and textures in images.", icon: "image" },
      { title: "Medical image analysis", text: "Finding disease in microscope and CT images.", icon: "scan" },
      { title: "Language models", text: "NLP and large language models for Bangla and English.", icon: "text" },
      { title: "Explainable AI", text: "Showing why a model made its decision.", icon: "eye" },
    ],
    projects: [
      {
        status: "Published",
        title: "Leukemia detection from microscope images",
        summary: "Convolutional neural networks that classify acute lymphoblastic leukemia from microscopic images.",
        team: "Team: lab faculty",
        link: readPaper,
        sdgs: [3],
      },
      {
        status: "Published",
        title: "Explainable credit card fraud detection",
        summary: "Machine learning models for fraud detection, explained to people with LIME.",
        team: "Team: lab faculty",
        link: readPaper,
        sdgs: [8, 16],
      },
    ],
    papers: [
      paper(
        "Integrating convolutional neural networks for microscopic image analysis in acute lymphoblastic leukemia classification",
        [3, 9]
      ),
      paper(
        "A Comparative Analysis of Credit Card Fraud Detection Using Different Machine Learning Techniques with LIME: A Human Explainable AI",
        [8, 16]
      ),
      paper(
        "Performance Evaluation of Shape-Specific and General Definition of Models Using Dynamic Deformable Template for Image-Based Object Recognition",
        [9]
      ),
      paper(
        "2D Gray Level Texture Segmentation: Statistical Features Extraction and Clustering Technique Approach with Efficient Cluster Centers",
        [9]
      ),
      paper("External Group Labelling of Objects in 2D Medical Images Using Spring-Mass Model", [3]),
      paper("Textual Labeling of Segmented Structures in 2D CT Slice Views", [3]),
    ],
    resources: [
      dataset("[Dataset name]", "[What the data holds and how to cite it.]"),
      code,
      {
        type: "Equipment",
        icon: "monitor",
        title: "GPU workstation",
        text: "[Compute available to members: GPUs, servers, cloud credits.]",
        action: { label: "Book time", href: "#" },
      },
      handbook,
    ],
  },
  {
    ...common,
    slug: "data-science-and-bioinformatics",
    name: "Data Science and Bioinformatics Research Lab",
    summary: "Statistics and data for health, energy and business.",
    themes: ["data", "ai"],
    icon: "chart",
    tone: "amber",
    recruiting: false,
    overview:
      "The lab turns raw data into decisions: forecasting electricity demand, finding outliers and analysing biological data. Work combines statistics, machine learning and partners who own the data.",
    mission: "Give local organizations reliable answers from their own data.",
    vision: "Open, reproducible data science for Bangladesh.",
    approach: "Clean data first, simple models before complex ones, and share the code.",
    head: 435,
    headInterests: "Bioinformatics, statistics, forecasting",
    faculty: [44, 438],
    areas: [
      { title: "Bioinformatics", text: "Analysing genetic and biological data.", icon: "dna" },
      { title: "Load forecasting", text: "Predicting electricity demand in Bangladesh.", icon: "trend" },
      { title: "Outlier detection", text: "Finding unusual points and choosing the right method.", icon: "scatter" },
      { title: "Statistical learning", text: "Models that are simple, tested and explained.", icon: "chart" },
    ],
    projects: [
      {
        status: "Published",
        title: "Electricity load forecasting for Bangladesh",
        summary: "Machine learning models for short and medium term load forecasting.",
        team: "Team: lab faculty",
        link: readPaper,
        sdgs: [7, 9],
      },
      placeholderProject,
    ],
    papers: [
      paper(
        "Short- and Medium-Term Electrical Load Forecasting in Bangladesh Using Machine Learning Approaches",
        [7, 9, 11]
      ),
      paper(
        "Visual Verification and Analysis of Outliers Using Optimal Outlier Detection Result by Choosing Proper Algorithm and Parameter",
        [9]
      ),
      placeholderPaper,
    ],
    resources: [dataset("[Load data source]", "[Where the data comes from and its licence.]"), code, handbook],
  },
  {
    ...common,
    slug: "iot-and-robotics",
    name: "IoT and Robotics Research Lab",
    summary: "Connected devices, robots and embedded systems.",
    themes: ["iot"],
    icon: "chip",
    tone: "blue",
    recruiting: true,
    overview:
      "The lab builds sensors, embedded systems and robots, and tests them in real settings, such as live air quality monitoring in Bangladesh.",
    mission: "Build low-cost hardware that solves local problems.",
    vision: "A maker space where students take ideas from circuit to product.",
    approach: "Prototype fast, measure in the field, then improve.",
    head: 349,
    headInterests: "IoT systems, robotics, embedded systems",
    faculty: [393, 334],
    areas: [
      { title: "IoT systems", text: "Connected sensors and devices that report in real time.", icon: "chip" },
      { title: "Robotics", text: "Robots that sense and move around obstacles.", icon: "robot" },
      { title: "Environmental sensing", text: "Measuring air quality with low-cost sensors.", icon: "wind" },
      { title: "VLSI design", text: "Designing digital circuits and chips.", icon: "layers" },
    ],
    projects: [
      {
        status: "Published",
        title: "Real-time air quality monitoring",
        summary: "IoT sensors and machine learning to track the air quality index across Bangladesh.",
        team: "Team: lab faculty",
        link: readPaper,
        sdgs: [3, 11, 13],
      },
      {
        status: "Completed",
        title: "Obstacle avoiding robot",
        summary: "A mobile robot that detects and steers around obstacles.",
        team: "Team: lab faculty",
        link: readPaper,
        sdgs: [9],
      },
    ],
    papers: [
      paper(
        "A real-time dataset of air quality index monitoring using IoT and machine learning in the perspective of Bangladesh",
        [3, 11, 13]
      ),
      paper("Obstacle Avoiding Robot", [9]),
      placeholderPaper,
    ],
    resources: [
      dataset("Air quality index dataset", "Real-time readings collected with IoT sensors in Bangladesh.", "Download"),
      code,
      {
        type: "Equipment",
        icon: "chip",
        title: "Hardware kits",
        text: "[Microcontrollers, sensors and tools members can borrow.]",
        action: { label: "See list", href: "#" },
      },
      handbook,
    ],
  },
  {
    ...common,
    slug: "software-engineering",
    name: "Software Engineering Research Lab",
    summary: "Reliable software and optimization problems.",
    themes: ["se"],
    icon: "code",
    tone: "primary",
    recruiting: false,
    overview:
      "The lab studies how to design, build and test reliable software, and how to schedule and optimize complex systems. Projects range from health apps to scheduling algorithms.",
    mission: "Help students build software that works in the real world.",
    vision: "Industry-ready engineers and research teams can use.",
    approach: "Learn by building, review every change, measure quality.",
    head: 458,
    headInterests: "Software design, optimization, scheduling",
    faculty: [460],
    areas: [
      { title: "Software design", text: "Architecture and design that stays easy to change.", icon: "layers" },
      { title: "Mobile health apps", text: "Apps that help patients manage their care.", icon: "phone" },
      { title: "Scheduling and optimization", text: "Algorithms for hard planning problems.", icon: "calendar" },
      { title: "Software testing", text: "Finding bugs before users do.", icon: "check" },
    ],
    projects: [
      {
        status: "Published",
        title: "DiaDoc: an app for diabetic patients",
        summary: "An Android app that helps people with diabetes track and manage their health.",
        team: "Team: lab faculty",
        link: readPaper,
        sdgs: [3],
      },
      {
        status: "[Status]",
        title: "[Capstone project title]",
        summary: "[Two line summary: what the team built and for whom.]",
        team: "Team: [Names]",
        sdgs: [],
      },
    ],
    papers: [
      paper("DiaDoc: An Android Based Smartphone Application for Diabetic Patients", [3]),
      paper("A Non-Linear Scheduling System with Multi Parameters", [9]),
      placeholderPaper,
    ],
    resources: [code, handbook],
  },
]

export const labsPage: LabsPage = {
  intro: {
    eyebrow: "Research",
    title: "Research labs",
    summary: "Discover the labs of CSE at State University of Bangladesh, and the people and ideas behind them.",
    search: "Search labs, research areas or researchers",
    image: { src: "/images/innovation-hub.jpg" },
  },
  themes: [
    { key: "all", label: "All labs" },
    { key: "ai", label: "AI and ML" },
    { key: "security", label: "Security" },
    { key: "data", label: "Data science" },
    { key: "iot", label: "IoT and robotics" },
    { key: "se", label: "Software" },
  ],
  labs,
  join: {
    title: "How to join a lab",
    text: "Students can join a lab for thesis, capstone or research work. Researchers and companies can collaborate.",
    steps: [
      { title: "Find", text: "Search the labs, or filter them by research theme." },
      { title: "Select", text: "Pick a lab and open it with Explore laboratory." },
      { title: "Explore", text: "Read about its research, team, projects and papers." },
      { title: "Connect", text: "Message the lab head to join or collaborate." },
    ],
  },
  journal: {
    label: "Journal",
    title: "Journal of SUB",
    text: "Read research by SUB faculty and students, or submit your own paper.",
    link: { label: "Visit the journal", href: links.journal },
  },
  projects: {
    label: "Students",
    title: "Student projects",
    text: "Thesis, capstone and contest work by CSE students, many done in the labs.",
    link: { label: "See projects", href: researchLinks.projects },
  },
  cta: {
    title: "Spring 2027 admission is open",
    subtitle: "Study and research with CSE. Questions about admission? Talk to us directly.",
  },
}

export const labPath = (lab: ResearchLab) => `${researchLinks.labs}/${lab.slug}`

export const getLab = (slug: string) => labs.find((lab) => lab.slug === slug)

/** Papers that aren't placeholders: the ones counted and mapped to SDGs. */
export const realPapers = (lab: ResearchLab) => lab.papers.filter((paper) => !isPlaceholder(paper.title))
