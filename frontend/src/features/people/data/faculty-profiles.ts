import { contact } from "@/config/site"
import { facultyPage } from "@/features/people/data/faculty"
import type { FacultyDetails, FacultyProfile, FacultyProfilePage } from "@/features/people/types"

// Static content until the Laravel endpoint exists; a profile endpoint should return FacultyDetails
// for a member. Keyed by the member's sub.ac.bd id (FacultyMember.id).
const details: Record<number, FacultyDetails> = {
  44: {
    email: "tarek@sub.edu.bd",
    bio: "Muhammad Masud Tarek is an Associate Professor in the Department of Computer Science and Engineering, with experience in both industry and teaching. He has worked at SUB since 2012.",
    experience: [
      "Associate Professor and Chairman (Acting), Department of CSE, State University of Bangladesh. At SUB since 2012.",
      "Joined the CSE department of Shahjalal University of Science and Technology in 1999.",
      "Worked in several software companies.",
    ],
    education: [
      "M.Sc. in Computational Visualistics, Otto-von-Guericke University Magdeburg, Germany",
      "Masters in Applied Statistics and Data Science, Jahangirnagar University",
    ],
    research: ["Data analysis", "Computer vision", "Large language models", "Deep learning"],
    interests:
      "Image processing and computer graphics. He is also working on microcontroller-based robotics and Android app development.",
    publications: [
      "CST-AFNet: A Dual Attention-based Deep Learning Framework for Intrusion Detection in IoT Networks",
      "Simulation of Lead-Free Double Absorber Solar Cell Using Cs2TiBr6/La2NiMnO6 Over 33% Efficiency",
      "Integrating convolutional neural networks for microscopic image analysis in acute lymphoblastic leukemia classification",
      "A real-time dataset of air quality index monitoring using IoT and machine learning in the perspective of Bangladesh",
      "Short- and Medium-Term Electrical Load Forecasting in Bangladesh Using Machine Learning Approaches",
      "A numerical analysis of a high-efficiency solar cell using a DFT explored nontoxic perovskite material",
      "A Comparative Analysis of Credit Card Fraud Detection Using Different Machine Learning Techniques with LIME: A Human Explainable AI",
      "Visual Verification and Analysis of Outliers Using Optimal Outlier Detection Result by Choosing Proper Algorithm and Parameter",
      "DiaDoc: An Android Based Smartphone Application for Diabetic Patients",
      "Performance Evaluation of Shape-Specific and General Definition of Models Using Dynamic Deformable Template for Image-Based Object Recognition",
      "External Group Labelling of Objects in 2D Medical Images Using Spring-Mass Model",
      "Obstacle Avoiding Robot",
      "2D Gray Level Texture Segmentation: Statistical Features Extraction and Clustering Technique Approach with Efficient Cluster Centers",
      "Textual Labeling of Segmented Structures in 2D CT Slice Views",
      "A Non-Linear Scheduling System with Multi Parameters",
    ],
  },
  45: { email: "drstalinalex.cse@sub.edu.bd", education: ["Ph.D., Anna University, Chennai"] },
  50: {
    email: "afia.cse@sub.edu.bd",
    position: "On study leave.",
    education: ["M.Sc. and B.Sc. in Software Engineering, IIT, University of Dhaka"],
    research: ["Software engineering"],
  },
  133: {
    education: ["Ph.D. student, BUET", "M.Sc. and B.Sc. in CSE, University of Dhaka"],
    research: ["Machine learning", "Deep learning", "Cyber security", "Computer vision", "HCI"],
  },
  174: { position: "Assistant Professor, Department of Economics, Jahangirnagar University." },
  184: {
    email: "mahmudul.cse@sub.edu.bd",
    education: ["M.S. and B.S. (Hons) in Mathematics, University of Dhaka"],
    research: ["Nanofluids", "Heat and mass transfer", "Numerical simulation"],
  },
  288: { position: "Professor and former Chairman, Department of CSE, Jahangirnagar University." },
  289: { position: "Associate Professor, Department of Accounting and Information Systems, Jagannath University." },
  294: {
    email: "shahreza.cse@sub.edu.bd",
    education: ["M.Sc. in Mobile Computing and Communications, University of Greenwich, UK", "B.Sc. in CSE, KUET"],
    research: ["Cyber security", "Blockchain", "Machine learning"],
  },
  319: {
    email: "alamgir.cse@sub.edu.bd",
    education: ["Ph.D. in ICT (ongoing), IICT, BUET", "M.Sc. in ICT, IICT, BUET", "B.Sc. in CSE, JUST"],
    research: ["ICT"],
  },
  333: {
    email: "sharmin.cse@sub.edu.bd",
    education: [
      "Ph.D., India",
      "M.Phil., University of Dhaka",
      "M.Sc. and B.Sc. in Applied Physics and Electronics, University of Dhaka",
    ],
    research: ["Applied physics", "Electronics"],
  },
  334: {
    email: "didarul.cse@sub.edu.bd",
    education: ["M.Sc. in EECE, MIST", "B.Sc. in EEE, East West University"],
    research: ["Renewable energy", "Power systems", "Power electronics", "Biosensors", "Machine learning", "VLSI"],
  },
  349: {
    email: "farhan.cse@sub.edu.bd",
    education: [
      "M.Sc. (ongoing), University of Guelph, Canada",
      "B.Sc. in CSE, Ahsanullah University of Science and Technology",
    ],
    research: ["AI", "IoT"],
  },
  351: {
    email: "syed.cse@sub.edu.bd",
    education: [
      "M.Sc. in CSE, Nanyang Technological University, Singapore",
      "MBA, Southern Illinois University Carbondale, USA",
      "B.Sc. in EEE, BUET",
    ],
  },
  387: { position: "Associate Professor, Department of Accounting, Faculty of Business Studies, University of Dhaka." },
  393: {
    education: [
      "M.Sc. in CSE, University of Dhaka",
      "B.Sc. in CSE, Bangladesh Army University of Science and Technology, Saidpur",
    ],
    research: ["IoT", "Robotics", "AI"],
  },
  394: { position: "Research Officer, BANBEIS, Ministry of Education." },
  395: {
    position:
      "Director, Institute of Skill Development and Continuing Education (ISDCE), State University of Bangladesh.",
  },
  396: { position: "Process Development Engineer, Walton Hi-Tech Industries Limited." },
  397: { position: "Data Scientist, BRAC Bank." },
  398: { position: "Data Scientist (Senior Principal Officer), Risk Management Division, BRAC Bank." },
  399: {
    position: "Assistant Programmer, Palli Daridro Bimochon Foundation (PDBF), Ministry of LGRD and Cooperatives.",
  },
  400: {
    email: "faruque.cse@sub.edu.bd",
    education: [
      "Ph.D. researcher, CSE, University of Rajshahi",
      "M.Sc. and B.Sc. in Computer Science and Technology, University of Rajshahi",
    ],
    research: ["Computer science"],
  },
  422: { position: "Associate Professor, Department of Accounting and Information Systems, Comilla University." },
  428: {
    email: "sovon.cse@sub.edu.bd",
    education: ["M.Sc. in CSE (ongoing), Jahangirnagar University", "B.Sc. in CSE, Jahangirnagar University"],
    research: ["AI", "Machine learning", "Reinforcement learning", "NLP", "IoT"],
  },
  431: { position: "Professor, Department of Statistics, Mawlana Bhashani Science and Technology University." },
  432: { position: "Lecturer, Gazipur Digital University." },
  435: {
    email: "masud.cse@sub.edu.bd",
    education: [
      "Ph.D. in Bioinformatics (Data Science), University of Chinese Academy of Sciences, Beijing, China",
      "M.Sc. and B.Sc. in Statistics, University of Rajshahi",
    ],
    research: ["Bioinformatics", "Data science", "Statistics"],
  },
  436: {
    email: "shohidul.cse@sub.edu.bd",
    education: [
      "Ph.D. in System Network and Security (Blockchain Technology), Universiti Malaysia Pahang Al-Sultan Abdullah, Malaysia",
      "M.Sc. and B.Sc., University of Rajshahi",
    ],
    research: ["Blockchain", "Network security"],
  },
  437: {
    email: "fahim.cse@sub.edu.bd",
    education: [
      "M.S., California State Polytechnic University, Pomona, USA",
      "Post-baccalaureate Transition Program, California State University, San Bernardino, USA",
      "B.Sc., BRAC University",
    ],
  },
  438: {
    email: "mushfiqur.cse@sub.edu.bd",
    education: ["M.Sc. in Statistics, University of Dhaka", "B.Sc. in Statistics, University of Dhaka"],
    research: ["Statistics"],
  },
  458: {
    email: "khaled.cse@sub.edu.bd",
    education: [
      "Ph.D., University of Waterloo, Canada",
      "M.Sc., University of Lethbridge, Canada",
      "M.S. and B.Sc. in CSE, University of Dhaka",
    ],
    research: ["Optimization", "Software engineering", "Location science", "Shipment consolidation", "IT"],
  },
  460: {
    education: [
      "M.Sc. in Software Engineering and Intelligent Systems, University of Alberta, Canada",
      "M.Sc. in Software Engineering, IIT, University of Dhaka",
      "B.Sc. in Software Engineering, IIT, University of Dhaka",
    ],
  },
}

export const facultyProfilePage: FacultyProfilePage = {
  address: contact.address,
  // The design's stand-ins for details we don't have yet. Remove this to hide whatever they fill.
  placeholders: {
    bio: "[Short biography of {name}: teaching focus, research journey and years at SUB.]",
    experience: ["[Position], [Organization], [Years]", "[Position], [Organization], [Years]"],
    education: ["[Degree], [University], [Year]"],
    research: ["[Research area]"],
    publications: [
      "[Paper title]. [Authors]. [Journal or conference], [Year].",
      "[Paper title]. [Authors]. [Journal or conference], [Year].",
      "[Paper title]. [Authors]. [Journal or conference], [Year].",
    ],
    publicationCount: "[Number] publications",
    email: "[Email]",
    office: "[Room], [Building]",
    phone: "09606782338, ext. [Ext.]",
    officeHours: "[Days and times]",
  },
  more: { title: "More faculty", subtitle: "Teachers you may also want to meet.", link: "All faculty" },
}

export function getFacultyProfile(slug: string): FacultyProfile | undefined {
  const member = facultyPage.members.find((m) => m.slug === slug)
  return member && { ...member, ...details[member.id] }
}
