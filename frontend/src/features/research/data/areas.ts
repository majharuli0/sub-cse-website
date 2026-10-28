import { links } from "@/config/site"
import type { Paper, ResearchAreasPage } from "@/features/research/types"

// Static content until the Laravel endpoint exists; it should return this same ResearchAreasPage shape.
// The one list of areas: the projects page's area filter and the home page's research topics read it.
// Faculty come from the faculty list (features/people/data/faculty.ts) by id, from their research
// interests on sub.ac.bd; papers are from their profiles.

const tarek = "Muhammad Masud Tarek et al."
const placeholder: Paper = { title: "[Paper title]", authors: "[Authors]. [Journal or conference], [Year]." }

export const researchAreasPage: ResearchAreasPage = {
  intro: {
    eyebrow: "Research",
    title: "Research areas",
    summary: "The five areas where CSE faculty and students do research.",
    image: { src: "/images/innovation-hub.jpg" },
  },
  areas: [
    {
      slug: "ai-and-machine-learning",
      name: "AI and machine learning",
      summary: "Deep learning, computer vision and language models.",
      topics: ["Computer vision", "NLP", "LLMs"],
      icon: "ml",
      tone: "purple",
      faculty: [44, 294, 428, 349, 393],
      papers: [
        {
          title:
            "Integrating convolutional neural networks for microscopic image analysis in acute lymphoblastic leukemia classification",
          authors: tarek,
        },
        {
          title:
            "A Comparative Analysis of Credit Card Fraud Detection Using Different Machine Learning Techniques with LIME: A Human Explainable AI",
          authors: tarek,
        },
        {
          title:
            "Performance Evaluation of Shape-Specific and General Definition of Models Using Dynamic Deformable Template for Image-Based Object Recognition",
          authors: tarek,
        },
        {
          title:
            "2D Gray Level Texture Segmentation: Statistical Features Extraction and Clustering Technique Approach with Efficient Cluster Centers",
          authors: tarek,
        },
        { title: "External Group Labelling of Objects in 2D Medical Images Using Spring-Mass Model", authors: tarek },
        { title: "Textual Labeling of Segmented Structures in 2D CT Slice Views", authors: tarek },
        placeholder,
      ],
    },
    {
      slug: "cyber-security-and-blockchain",
      name: "Cyber security and blockchain",
      shortName: "Cyber security",
      summary: "Keeping networks, systems and data safe.",
      topics: ["Blockchain", "Network security"],
      icon: "security",
      tone: "brand",
      faculty: [436, 294],
      papers: [
        {
          title: "CST-AFNet: A Dual Attention-based Deep Learning Framework for Intrusion Detection in IoT Networks",
          authors: tarek,
        },
        placeholder,
        placeholder,
      ],
    },
    {
      slug: "data-science-and-bioinformatics",
      name: "Data science and bioinformatics",
      shortName: "Data science",
      summary: "Statistics and data for health, energy and business.",
      topics: ["Bioinformatics", "Statistics", "Forecasting"],
      icon: "data",
      tone: "amber",
      faculty: [435, 44, 438],
      papers: [
        {
          title: "Short- and Medium-Term Electrical Load Forecasting in Bangladesh Using Machine Learning Approaches",
          authors: tarek,
        },
        {
          title:
            "Visual Verification and Analysis of Outliers Using Optimal Outlier Detection Result by Choosing Proper Algorithm and Parameter",
          authors: tarek,
        },
        placeholder,
      ],
    },
    {
      slug: "iot-and-robotics",
      name: "IoT and robotics",
      summary: "Connected devices, robots and embedded systems.",
      topics: ["IoT", "Robotics", "VLSI"],
      icon: "iot",
      tone: "blue",
      faculty: [349, 393, 334],
      papers: [
        {
          title:
            "A real-time dataset of air quality index monitoring using IoT and machine learning in the perspective of Bangladesh",
          authors: tarek,
        },
        { title: "Obstacle Avoiding Robot", authors: tarek },
        placeholder,
      ],
    },
    {
      slug: "software-engineering",
      name: "Software engineering",
      summary: "Reliable software and optimization problems.",
      topics: ["Software design", "Optimization"],
      icon: "software",
      tone: "primary",
      faculty: [458, 460],
      papers: [
        { title: "DiaDoc: An Android Based Smartphone Application for Diabetic Patients", authors: tarek },
        { title: "A Non-Linear Scheduling System with Multi Parameters", authors: tarek },
        placeholder,
      ],
    },
  ],
  journal: {
    label: "Journal",
    title: "Journal of SUB",
    text: "Read research by SUB faculty and students, or submit your own paper.",
    link: { label: "Visit the journal", href: links.journal },
  },
  cta: {
    title: "Spring 2027 admission is open",
    subtitle: "Study and research with CSE. Questions about admission? Talk to us directly.",
  },
}

/** Bracketed text marks content still to come, e.g. "[Paper title]". */
export const isPlaceholder = (text: string) => /^\[.*\]$/.test(text.trim())

export const getResearchArea = (slug: string) => researchAreasPage.areas.find((area) => area.slug === slug)
