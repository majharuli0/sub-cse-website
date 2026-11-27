/*
 * Content of the CSE Conference page (/conference). Static for now; it can move to the Laravel
 * API later, section by section. Text in [square brackets] is still to be confirmed by the
 * department and shows on the page as written.
 */

export type Tone = "coral" | "sun" | "mint" | "violet" | "sky"

export const conferencePage = {
  meta: {
    title: "CSE Conference 2027",
    description:
      "The CSE Conference 2027 at State University of Bangladesh: call for papers, tracks, important dates, author guide, registration and venue.",
  },

  /** The sticky bar's links, in page order. "about" sits under Overview. */
  sections: [
    { id: "overview", label: "Overview" },
    { id: "cfp", label: "Call for papers" },
    { id: "dates", label: "Dates" },
    { id: "speakers", label: "Speakers" },
    { id: "authors", label: "Authors" },
    { id: "program", label: "Program" },
    { id: "register", label: "Registration" },
    { id: "venue", label: "Venue" },
    { id: "committee", label: "Committee" },
    { id: "sponsors", label: "Sponsors" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    status: "Call for papers is open",
    kicker: "[1st] International Conference on [Conference theme]",
    title: "CSE Conference",
    year: "2027",
    lead: "Hosted by the Department of Computer Science and Engineering, State University of Bangladesh. [One line on the theme and who should attend.]",
    facts: [
      { label: "Dates", value: "[DD to DD Month 2027]" },
      { label: "Venue", value: "SUB permanent campus, Kanchan" },
      { label: "Paper deadline", value: "[DD Month 2027]" },
    ],
    actions: {
      primary: { label: "Submit paper", href: "#submit" },
      secondary: { label: "Register", href: "#register" },
      link: { label: "View call for papers", href: "#cfp" },
    },
    organizers: [
      { label: "Organized by", value: "Department of CSE, SUB" },
      { label: "Technical co-sponsor", value: "[Co-sponsor name]" },
    ],
  },

  quickLinks: [
    { title: "Paper rules", meta: "Initial submission", href: "#authors" },
    { title: "Template", meta: "[Official format]", href: "#authors" },
    { title: "Submit", meta: "Submission portal", href: "#submit" },
    { title: "Important dates", meta: "Deadlines", href: "#dates" },
    { title: "Camera-ready", meta: "Final paper steps", href: "#authors" },
    { title: "Registration", meta: "Fee details", href: "#register" },
  ],

  about: {
    eyebrow: "About the conference",
    title: "Where computing research in Bangladesh meets",
    paragraphs: [
      "[Conference name] brings together researchers, academics, students and industry professionals to share new work across computer science and engineering. It is organized by the Department of Computer Science and Engineering at State University of Bangladesh.",
      "Authors are invited to submit original, unpublished papers. Accepted and presented papers will be submitted for inclusion in [proceedings publisher], subject to its scope and quality requirements.",
    ],
    glance: [
      { label: "Edition", value: "[1st]", tone: "coral" },
      { label: "Tracks", value: "8", tone: "sun" },
      { label: "Review", value: "Double-blind", tone: "mint" },
      { label: "Paper length", value: "Up to [6] pages", tone: "violet" },
      { label: "Proceedings", value: "[Publisher]", tone: "sky" },
      { label: "Language", value: "English", tone: null },
    ] satisfies { label: string; value: string; tone: Tone | null }[],
  },

  cfp: {
    eyebrow: "Call for papers",
    title: "Conference tracks",
    subtitle: "We invite original research in these areas. Accepted papers are grouped into the tracks below.",
    /** The call for papers PDF; the button shows only when there is one. */
    pdf: null as { label: string; href: string } | null,
    tracks: [
      {
        title: "Artificial intelligence and machine learning",
        topics: ["Deep learning", "Reinforcement learning", "Explainable AI", "Generative models"],
      },
      {
        title: "Data science and big data",
        topics: ["Data mining and analytics", "Big data systems", "Bioinformatics", "Recommender systems"],
      },
      {
        title: "Computer vision and language",
        topics: [
          "Image and video processing",
          "Natural language processing",
          "Large language models",
          "Bangla language computing",
        ],
      },
      {
        title: "Cybersecurity and blockchain",
        topics: ["Network security", "Cryptography", "Blockchain applications", "Digital forensics"],
      },
      {
        title: "Internet of things and embedded systems",
        topics: [
          "Sensor networks",
          "Edge and fog computing",
          "Smart health and agriculture",
          "Robotics and automation",
        ],
      },
      {
        title: "Networks and cloud computing",
        topics: [
          "Wireless and 5G/6G networks",
          "Distributed systems",
          "Cloud and serverless",
          "Software-defined networking",
        ],
      },
      {
        title: "Software engineering",
        topics: ["Testing and quality", "DevOps and MLOps", "Requirements and design", "Human factors in software"],
      },
      {
        title: "Emerging and cross-disciplinary computing",
        topics: ["Human–computer interaction", "AR and VR", "Quantum computing", "Computing education"],
      },
    ],
  },

  dates: {
    eyebrow: "Mark your calendar",
    title: "Important dates",
    subtitle: "Submit early. All deadlines are 11:59 pm Bangladesh time.",
    items: [
      { label: "Paper submission deadline", date: "[DD Mon 2027]" },
      { label: "Notification of acceptance", date: "[DD Mon 2027]" },
      { label: "Camera-ready submission", date: "[DD Mon 2027]" },
      { label: "Registration deadline", date: "[DD Mon 2027]" },
    ],
    /** The last, highlighted step. */
    conference: { label: "Conference days", date: "[DD to DD Mon 2027]", place: "SUB permanent campus, Kanchan" },
  },

  speakers: {
    eyebrow: "Keynote and plenary",
    title: "Speakers",
    subtitle: "Distinguished speakers from academia and industry. Speakers will be announced soon.",
    items: [
      { role: "Keynote", name: "[Speaker name]", affiliation: "[Title, affiliation]" },
      { role: "Keynote", name: "[Speaker name]", affiliation: "[Title, affiliation]" },
      { role: "Plenary", name: "[Speaker name]", affiliation: "[Title, affiliation]" },
      { role: "Plenary", name: "[Speaker name]", affiliation: "[Title, affiliation]" },
    ],
  },

  authors: {
    eyebrow: "Author information",
    title: "Guide for authors",
    subtitle: "Read these guidelines before you submit your paper.",
    initial: {
      rules: [
        {
          title: "Double-blind review",
          text: "Leave out author names, affiliations, addresses and emails in the first submission.",
        },
        { title: "Paper template", text: "Use the [IEEE double-column] conference template and submit a PDF." },
        { title: "Paper length", text: "Up to [6] pages, including figures, tables, equations and references." },
        {
          title: "Presentation is required",
          text: "A registered author must present the paper for it to go into the proceedings.",
        },
      ],
      specs: [
        { label: "Paper length", value: "[6] pages maximum" },
        { label: "File type", value: "PDF" },
        { label: "Maximum file size", value: "[2 MB]" },
        { label: "Paper size", value: "A4" },
        { label: "Fonts", value: "All embedded" },
        { label: "Language", value: "English only" },
      ],
    },
    cameraReady: {
      steps: [
        {
          title: "Revise your paper",
          text: "Address every reviewer comment and proofread. Add author names and affiliations now.",
        },
        {
          title: "Check the PDF",
          text: "Make the file compatible with [IEEE PDF eXpress or the publisher's checker].",
        },
        {
          title: "Upload the final version",
          text: "Upload the camera-ready PDF in [the submission portal]. No password protection, all fonts embedded.",
        },
        { title: "Submit the copyright form", text: "Complete the [electronic copyright form] for your paper." },
        { title: "Register and pay", text: "At least one author registers before the registration deadline." },
      ],
      note: "Authors cannot be added or removed after acceptance.",
    },
    presentation: [
      "Be in the session room at least 15 minutes before your session starts.",
      "Report to the session chair before the session begins.",
      "Load your slides on the room computer before the session.",
      "Each talk gets [15] minutes, including questions.",
      "Stay for the whole session. The order of talks may change.",
    ],
    submit: {
      eyebrow: "Paper submission",
      title: "Submission portal",
      text: "Prepare your paper with the template above and submit it as a PDF through [Microsoft CMT or EasyChair]. Papers that do not follow the format may be rejected without review.",
      opens: "Opens [DD Month 2027]",
      /** The portal link; the button shows only when there is one. */
      portal: null as { label: string; href: string } | null,
      note: "Plagiarism and multiple submission are checked under [publisher] policy.",
    },
  },

  program: {
    eyebrow: "Technical program",
    title: "Three days at a glance",
    subtitle: "A draft outline. The full program is published after acceptance.",
    days: [
      {
        label: "Day 1",
        date: "[Date]",
        items: ["Registration and opening ceremony", "Keynote talk", "Technical sessions"],
      },
      {
        label: "Day 2",
        date: "[Date]",
        items: ["Plenary talk", "Parallel technical sessions", "Poster session and networking"],
      },
      { label: "Day 3", date: "[Date]", items: ["Technical sessions", "Best paper awards", "Closing ceremony"] },
    ],
  },

  registration: {
    eyebrow: "Registration",
    title: "Registration fees",
    text: "Each registration covers one accepted paper. [Discount for a second paper by the same author.]",
    opens: "Registration opens [DD Month 2027]",
    /** The registration form; the button shows only when there is one. */
    form: null as { label: string; href: string } | null,
    columns: ["Category", "Local (BDT)", "Foreign (USD)"],
    fees: [
      { category: "Author, non-student", local: "[0,000]", foreign: "[000]" },
      { category: "Author, student", local: "[0,000]", foreign: "[000]" },
      { category: "Participant, non-student", local: "[0,000]", foreign: "[000]" },
      { category: "Participant, student", local: "[0,000]", foreign: "[000]" },
    ],
  },

  venue: {
    eyebrow: "Venue and travel",
    title: "SUB permanent campus",
    address: "State University of Bangladesh, 696 Kendua, Kanchan, Rupganj, Narayanganj, Dhaka-1461.",
    travel: "[How to get there: shuttle, parking and nearby hotels for visiting authors.]",
    image: { src: "/images/campus.jpg", alt: "The SUB permanent campus building at Kanchan" },
    directions: "https://maps.google.com/?q=State+University+of+Bangladesh",
  },

  committees: {
    eyebrow: "People",
    title: "Conference committees",
    subtitle: "The committees that guide the technical program and run the conference.",
    groups: [
      {
        title: "Organizing committee",
        tone: "coral",
        members: [
          { role: "Chief patron", name: "[Name], Vice Chancellor, SUB" },
          { role: "General chair", name: "[Name]" },
          { role: "Organizing chair", name: "[Name]" },
          { role: "Organizing secretary", name: "[Name]" },
          { role: "Treasurer", name: "[Name]" },
        ],
      },
      {
        title: "Technical committee",
        tone: "mint",
        members: [
          { role: "Technical program chair", name: "[Name]" },
          { role: "Technical secretary", name: "[Name]" },
          { role: "Publication chair", name: "[Name]" },
        ],
      },
      {
        title: "Advisory committee",
        tone: "violet",
        members: [
          { role: "[Name]", name: "[Affiliation, country]" },
          { role: "[Name]", name: "[Affiliation, country]" },
          { role: "[Name]", name: "[Affiliation, country]" },
        ],
      },
    ] as { title: string; tone: Tone; members: { role: string; name: string }[] }[],
  },

  sponsors: {
    eyebrow: "Sponsors and partners",
    title: "Support the conference",
    subtitle: "Sponsors connect with researchers and students from across the country.",
    cta: { label: "Become a sponsor", href: "mailto:cse@sub.edu.bd" },
    tiers: [
      { name: "Platinum", level: "platinum", logos: ["[Sponsor logo]", "[Sponsor logo]"] },
      { name: "Gold", level: "gold", logos: ["[Sponsor logo]", "[Sponsor logo]", "[Sponsor logo]"] },
      { name: "Silver", level: "silver", logos: ["[Logo]", "[Logo]", "[Logo]", "[Logo]"] },
    ] as { name: string; level: "platinum" | "gold" | "silver"; logos: string[] }[],
  },

  contact: {
    eyebrow: "Contact",
    title: "Questions about the conference?",
    email: { label: "[conference email], cse@sub.edu.bd", href: "mailto:cse@sub.edu.bd" },
    phone: { label: "09606782338 ext. 212", href: "tel:09606782338" },
    address: "Department of CSE, State University of Bangladesh, Kanchan, Rupganj, Narayanganj",
    previous: {
      title: "Previous editions",
      text: "[Earlier editions with proceedings and committee links go here.]",
    },
    faqs: [
      {
        q: "Who can submit a paper?",
        a: "Researchers, academics, students and industry professionals. Papers must be original and not under review anywhere else.",
      },
      {
        q: "Is the review double-blind?",
        a: "Yes. Remove author names, affiliations and any other identifying details from the first submission.",
      },
      { q: "Can I present online?", a: "[Say whether remote presentation is allowed, and how it works.]" },
      {
        q: "Where will accepted papers be published?",
        a: "Accepted and presented papers will be submitted to [proceedings publisher], subject to its scope and quality requirements.",
      },
      {
        q: "How many papers does one registration cover?",
        a: "One registration covers one accepted paper. [Add any discount for a second paper.]",
      },
    ],
  },
}

/** Track cards cycle through these colors, as in the design. */
export const trackTones: Tone[] = ["coral", "sun", "mint", "violet", "sky"]
