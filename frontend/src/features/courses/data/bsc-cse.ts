import type { Course, CourseType, CurriculumCourse } from "@/features/courses/types"

const course = (
  code: string,
  title: string,
  credits: number,
  type: CourseType,
  lab?: CurriculumCourse["lab"]
): CurriculumCourse => ({ code, title, credits, type, ...(lab && { lab }) })

const elective = (n: number) => course(`Elective ${n}`, "Choose from a specialization", 3, "elective")

export const bscCse: Course = {
  slug: "bsc-in-cse",
  title: "B.Sc. in Computer Science and Engineering",
  shortTitle: "B.Sc. in CSE",
  level: "Undergraduate program",
  summary:
    "Build a strong base in software, hardware and theory, then specialize in areas like AI, data analytics, cyber security or IoT. Classes are hands-on, in modern labs.",
  image: {
    src: "/images/lab.jpg",
    alt: "CSE faculty and students together in a SUB computer lab",
    position: "50% 55%",
  },
  applyUrl: "http://119.148.8.225:8070/Default.aspx",
  syllabusUrl: "https://drive.google.com/file/d/11FxHK1vN9Ci6RShKRfnOY5gfa4Kc1qKh/view?usp=sharing",
  facts: [
    { label: "Duration", value: "4 years" },
    { label: "Credits", value: "140" },
    { label: "Courses", value: "58" },
    { label: "Intakes", value: "Spring and Fall" },
    { label: "Needed to graduate", value: "2.50 CGPA" },
  ],
  overview: {
    body: "The CSE department runs under the School of Science and Technology and prepares IT professionals for software, industry, business and finance. You start with foundations in programming, mathematics and electronics, move into core computing like algorithms, networks and operating systems, then shape your degree with advanced electives.",
    highlights: [
      {
        icon: "lab",
        title: "Hands-on from day one",
        description: "Classes run in multimedia classrooms and well-equipped labs.",
      },
      {
        icon: "specialize",
        title: "Specialize your way",
        description: "Pick 6 electives from 8 areas, from AI to game development.",
      },
      {
        icon: "project",
        title: "Finish with real work",
        description: "An internship, capstone project or thesis in your final year.",
      },
    ],
  },
  credits: {
    title: "How the 140 credits are split",
    subtitle: "58 courses: 39 theory, 17 labs and 2 project courses.",
    note: "15 class weeks per semester. Finish in 4 years, or within 8 years at most.",
    split: [
      { label: "Core courses", credits: 65, tone: "primary" },
      { label: "Basic science and engineering", credits: 18, tone: "blue" },
      { label: "Elective courses", credits: 18, tone: "brand" },
      { label: "General education", credits: 15, tone: "warm" },
      { label: "Mathematics and statistics", credits: 12, tone: "amber" },
      { label: "Language, history and culture", credits: 6, tone: "slate" },
      { label: "Internship, capstone or thesis", credits: 6, tone: "indigo" },
    ],
  },
  years: [
    {
      theme: "Foundations",
      semesters: [
        [
          course("CSE-1101", "Discrete Mathematics", 3, "core"),
          course("CSE-1102", "Foundation of Computer Programming", 1, "core", "only"),
          course("PHY-1101", "Physics", 3, "science"),
          course("BNG-1101/1103", "Bangladesh Studies or Bangla Language", 3, "general"),
          course("SUB-599", "Ethics and Aesthetics", 0, "general"),
        ],
        [
          course("CSE-1103", "Structured Programming Language", 4, "core", "with"),
          course("EEE-1101", "Electrical Circuit Analysis", 4, "science", "with"),
          course("STA-1101", "Statistics for Engineers", 3, "science"),
          course("ENG-1101", "Communicative English", 3, "general"),
        ],
        [
          course("EEE-1103", "Electronic Devices and Circuits", 4, "science", "with"),
          course("MAT-1101", "Coordinate Geometry and Calculus", 3, "science"),
          course("CHE-1101", "Chemistry", 3, "science"),
          course("HUM-1101/1103", "Performing Arts or Public Speaking", 3, "general"),
        ],
      ],
    },
    {
      theme: "Core programming",
      semesters: [
        [
          course("CSE-2101", "Object Oriented Programming", 4, "core", "with"),
          course("CSE-2105", "Database Management Systems", 4, "core", "with"),
          course("MAT-2101", "Differential Equation and Linear Algebra", 3, "science"),
        ],
        [
          course("CSE-2103", "Automata Theory and Compiler", 4, "core", "with"),
          course("CSE-2107", "Data Structure", 4, "core", "with"),
          course("EEE-2101", "Digital Logic Design", 4, "science", "with"),
        ],
        [
          course("CSE-2111", "Computer Architecture", 3, "core"),
          course("CSE-2113", "Software Engineering", 4, "core", "with"),
          course("MAT-2103", "Numerical Methods and Applied Mathematics", 3, "science"),
          course("HUM-2101", "Financial and Managerial Accounting", 3, "general"),
        ],
      ],
    },
    {
      theme: "Systems and AI",
      semesters: [
        [
          course("CSE-3101", "Algorithms", 4, "core", "with"),
          course("CSE-3103", "Computer Networking", 4, "core", "with"),
          course("BUS-3101", "Industrial Engineering and Operations Management", 3, "general"),
        ],
        [
          course("CSE-3107", "Microprocessor and Microcontroller", 4, "core", "with"),
          course("CSE-3109", "Computer Graphics", 4, "core", "with"),
          course("CSE-3115", "System Analysis and Design", 3, "core"),
        ],
        [
          course("CSE-3111", "Operating System", 4, "core", "with"),
          course("CSE-3113", "Artificial Intelligence", 4, "core", "with"),
          elective(1),
          elective(2),
        ],
      ],
    },
    {
      theme: "Specialize and graduate",
      semesters: [
        [
          course("CSE-4100", "Internship, Capstone Project or Thesis, Part I", 3, "project"),
          course("CSE-4101", "Machine Learning", 3, "core"),
          elective(3),
          elective(4),
        ],
        [
          course("CSE-4103", "Mobile Application Development", 4, "core", "with"),
          course("CSE-4150", "Capstone Project or Thesis, Part II", 3, "project"),
          course("HUM-4101", "Economics for Engineers", 3, "general"),
        ],
        [course("HUM-4103", "Professional Ethics and Environment Protection", 3, "general"), elective(5), elective(6)],
      ],
    },
  ],
  courseMap: {
    image: {
      src: "/images/bsc-cse-course-map.jpg",
      alt: "Course map showing how B.Sc. in CSE courses connect across 12 semesters",
      width: 3780,
      height: 1761,
    },
    pdf: "/files/bsc-cse-course-map.pdf",
    description:
      "All 12 semesters on one page, with arrows showing which courses lead into the next, from programming basics to machine learning.",
  },
  specializations: {
    subtitle: "Take any 6 electives in Years 3 and 4. Stay in one area or mix several.",
    startNote: "Electives start in Semester 9",
    areas: [
      {
        key: "ml",
        name: "Machine learning and AI",
        description: "Teach computers to see, read and learn from data.",
        icon: "ml",
        tone: "purple",
        courses: [
          { code: "CSE-5103", title: "Computer Vision and Image Processing" },
          { code: "CSE-5105", title: "Pattern Recognition and Analysis" },
          { code: "CSE-5107", title: "Artificial Neural Network" },
          { code: "CSE-5109", title: "Natural Language Processing" },
          { code: "CSE-5111", title: "Bioinformatics" },
          { code: "CSE-5151", title: "Neuro-informatics" },
        ],
      },
      {
        key: "data",
        name: "Data analytics",
        description: "Turn large datasets into insight for business and research.",
        icon: "data",
        tone: "amber",
        courses: [
          { code: "CSE-5113", title: "Data Science and Applications" },
          { code: "CSE-5115", title: "Data Mining and Warehousing" },
          { code: "CSE-5119", title: "Big Data Analysis" },
          { code: "CSE-5121", title: "Complex Data Visualization" },
          { code: "CSE-5125", title: "Business Analytics" },
        ],
      },
      {
        key: "security",
        name: "Cyber security and cloud",
        description: "Protect systems, networks and data, on premises and in the cloud.",
        icon: "security",
        tone: "brand",
        courses: [
          { code: "CSE-5117", title: "Blockchain and Cryptocurrency" },
          { code: "CSE-5129", title: "Digital Forensics" },
          { code: "CSE-5131", title: "Cryptology and Cryptography" },
          { code: "CSE-5133", title: "Network Security" },
          { code: "CSE-5135", title: "Cloud Security" },
          { code: "CSE-5137", title: "Blockchain and Distributed Security" },
          { code: "CSE-5139", title: "Ethical Hacking and System Security" },
          { code: "CSE-5153", title: "Parallel Processing and Distributed System" },
          { code: "CSE-5159", title: "Cloud Computing" },
          { code: "CSE-5179", title: "Computer and Cyber Security" },
        ],
      },
      {
        key: "software",
        name: "Software engineering",
        description: "Plan, build, test and manage reliable software products.",
        icon: "software",
        tone: "primary",
        courses: [
          { code: "CSE-5101", title: "Software Testing and Quality Assurance" },
          { code: "CSE-5123", title: "E-commerce and Web Engineering" },
          { code: "CSE-5125", title: "Business Analytics" },
          { code: "CSE-5127", title: "IT Audit: Concepts and Practice" },
          { code: "CSE-5147", title: "Object-Oriented Software Engineering" },
          { code: "CSE-5149", title: "Basic Graph Theory" },
          { code: "BUS-5101", title: "Strategic Planning, Development and Implementation" },
          { code: "BUS-5103", title: "Corporate and Legal Affairs" },
          { code: "BUS-5105", title: "Project and Service Management" },
        ],
      },
      {
        key: "networking",
        name: "Networking",
        description: "Design and run the networks that connect everything.",
        icon: "network",
        tone: "cyan",
        courses: [
          { code: "CSE-5153", title: "Parallel Processing and Distributed System" },
          { code: "CSE-5155", title: "Network Management and Administration" },
          { code: "CSE-5157", title: "Cellular and Wireless Communication" },
          { code: "CSE-5161", title: "Data and Telecommunication" },
          { code: "CSE-5177", title: "Data and Communication Engineering" },
        ],
      },
      {
        key: "iot",
        name: "IoT and robotics",
        description: "Build smart devices, robots and embedded systems.",
        icon: "iot",
        tone: "blue",
        courses: [
          { code: "CSE-5163", title: "Computer Peripherals and Interfacing" },
          { code: "CSE-5165", title: "IoT and Microcontroller" },
          { code: "CSE-5167", title: "Quantum Computing" },
          { code: "CSE-5169", title: "Robotics" },
          { code: "CSE-5171", title: "Embedded System Engineering" },
          { code: "CSE-5173", title: "VLSI Design" },
          { code: "CSE-5175", title: "Human Computer Interaction" },
        ],
      },
      {
        key: "games",
        name: "Computer games",
        description: "Create games, from physics and design to your own engine.",
        icon: "games",
        tone: "warm",
        courses: [
          { code: "CSE-5143", title: "Computational Geometry" },
          { code: "CSE-5145", title: "Simulations and Modeling" },
          { code: "CSE-5181", title: "Game Programming" },
          { code: "CSE-5183", title: "Game Physics" },
          { code: "CSE-5185", title: "Game Design Principles" },
          { code: "CSE-5187", title: "Game Engine Development" },
        ],
      },
      {
        key: "vr",
        name: "Multimedia and VR",
        description: "Build immersive experiences with VR, AR and Unity.",
        icon: "vr",
        tone: "pink",
        courses: [
          { code: "CSE-5141", title: "Multimedia Technology and Applications" },
          { code: "CSE-5189", title: "Metaverse Fundamentals" },
          { code: "CSE-5191", title: "VR, AR and Extended Reality Fundamentals" },
          { code: "CSE-5193", title: "Unity: Immersive Technology" },
        ],
      },
    ],
  },
  admission: {
    subtitle: "Admission is open year round for two intakes: Spring (January to June) and Fall (July to December).",
    requirements: [
      { title: "National curriculum", body: "Minimum GPA 2.50 in both SSC and HSC, or equivalent." },
      {
        title: "English medium",
        body: "At least 5 subjects at O level and 2 at A level. Four of these seven need a B grade (GPA 4.0) and the other three a C grade (GPA 3.5).",
      },
    ],
    contact: {
      note: "The admission office is also open on Fridays and Saturdays.",
      email: "cse@sub.edu.bd",
      phone: { label: "09606782338, ext. 212", href: "tel:09606782338" },
    },
  },
}
