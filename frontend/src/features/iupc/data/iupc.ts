/*
 * Content of the SUB IUPC page (/iupc). Static for now; the team list and notices can come from the
 * contest site's API later. Text in [square brackets] is still to be confirmed.
 */

const site = "https://iupc.sub.edu.bd"

export const iupcLinks = {
  register: `${site}/coach/register`,
  login: `${site}/coach/login`,
  notices: `${site}/notices`,
  email: "iupc@sub.edu.bd",
  phone: "+8801766663563",
  bkash: "01766663563",
}

/** A date at the start of that day in Bangladesh (UTC+6), as a timestamp. */
const bdDay = (y: number, month: number, d: number) => Date.UTC(y, month - 1, d, -6)

export const iupcPage = {
  meta: {
    title: "SUB IUPC 2027",
    description:
      "SUB Inter University Programming Contest 2027: dates, registration steps for coaches, contest rules, teams, notices and past winners.",
  },

  hero: {
    title: "SUB IUPC",
    year: "2027",
    lead: "State University of Bangladesh Inter University Programming Contest. Teams of three, one problem set, five hours against the clock.",
    keys: [
      { label: "Contest day", value: "16 Jan 2027", note: "Saturday, at SUB", icon: "calendar" },
      { label: "Fee per team", value: "BDT 6,000", note: "After selection, by bKash", icon: "wallet" },
      { label: "Prize pool", value: "BDT 100,000+", note: "Total", icon: "trophy" },
      { label: "Team", value: "3 + coach", note: "From one university", icon: "users" },
    ] as { label: string; value: string; note: string; icon: "calendar" | "wallet" | "trophy" | "users" }[],
  },

  /** Registration window, for the countdown and its progress bar. Deadline 24 Dec 2026, 11:59:59 pm BST. */
  registration: {
    /** Off hides the Register buttons, whatever the deadline says. */
    open: true,
    opened: bdDay(2026, 8, 31),
    deadline: Date.UTC(2026, 11, 24, 17, 59, 59),
    openedLabel: "Opened 31 Aug 2026",
    deadlineLabel: "24 Dec 2026, 11:59 pm",
    closesLabel: "closes 24 Dec 2026",
  },

  milestones: [
    { label: "Registration start", date: "31 Aug 2026", weekday: "Monday", at: bdDay(2026, 8, 31) },
    { label: "Registration deadline", date: "24 Dec 2026", weekday: "Thursday", at: bdDay(2026, 12, 24) },
    { label: "Initial selection", date: "30 Dec 2026", weekday: "Wednesday", at: bdDay(2026, 12, 30) },
    { label: "Payment deadline", date: "3 Jan 2027", weekday: "Sunday", at: bdDay(2027, 1, 3) },
    { label: "Mock test", date: "15 Jan 2027", weekday: "Friday", at: bdDay(2027, 1, 15) },
    { label: "Contest day", date: "16 Jan 2027", weekday: "Saturday", at: bdDay(2027, 1, 16) },
  ],

  latestNotice: "Registration is open for IUPC 2027!",

  /** The page's tabs, A to H. */
  tabs: [
    {
      id: "about",
      label: "About",
      title: "About the contest",
      sub: "What SUB IUPC 2027 is, who can take part and what it aims to do.",
      color: "#c62f36",
    },
    {
      id: "teams",
      label: "Teams",
      title: "Teams",
      sub: "Every team entered so far. Search by team or institution.",
      color: "#c2410c",
    },
    {
      id: "register",
      label: "How to register",
      title: "How to register",
      sub: "Everything a coach needs, from creating an account to contest day.",
      color: "#8a6100",
    },
    {
      id: "rules",
      label: "Rules",
      title: "Contest rules",
      sub: "Please read carefully before registering. 11 sections, 40 rules.",
      color: "#1e7e4f",
    },
    {
      id: "notices",
      label: "Notices",
      title: "Notice board",
      sub: "Official announcements and updates for SUB IUPC.",
      color: "#0f766e",
    },
    {
      id: "archive",
      label: "Archive",
      title: "Archive",
      sub: "Past SUB IUPC contests and their winners.",
      color: "#2f4fc7",
    },
    {
      id: "faq",
      label: "FAQ",
      title: "Frequently asked questions",
      sub: "Quick answers for coaches and contestants. Still unsure? Write to iupc@sub.edu.bd.",
      color: "#7a3db8",
    },
    { id: "contact", label: "Contact", title: "Contact", sub: "Reach the SUB IUPC organizers.", color: "#b5307e" },
  ],

  about: {
    features: [
      { title: "Teams of three", text: "Each team is made up of three contestants and a coach.", icon: "users" },
      { title: "Algorithmic challenge", text: "Solve a problem set under strict time pressure.", icon: "code" },
      { title: "University pride", text: "Represent your university against the best in Bangladesh.", icon: "flag" },
    ] as const,
    intro: [
      "The Inter University Programming Contest (IUPC) 2027, organized by the Department of Computer Science and Engineering (CSE), State University of Bangladesh (SUB), is a premier platform for university students to challenge their programming skills, sharpen their problem-solving abilities, and compete with some of the brightest young programmers from universities across Bangladesh.",
      "IUPC 2027 is more than a programming contest. It is a test of logic, creativity, speed, strategy, and teamwork. Participants will face challenging algorithmic problems that demand innovative thinking, efficient coding, and smart decision-making under pressure.",
      "Whether you are an experienced competitive programmer or an ambitious problem solver ready to take on your next challenge, IUPC 2027 is your arena to think deeper, code smarter, and compete harder.",
    ],
    more: [
      {
        title: "Why IUPC 2027?",
        paragraphs: [
          "Competitive programming is not just about writing code. It is about thinking beyond the obvious, finding elegant solutions, and turning ideas into working algorithms under pressure.",
        ],
      },
      {
        title: "The challenge",
        paragraphs: [
          "Get ready to think fast, code smart, and solve strategically! Teams will compete against the clock to solve a carefully designed set of algorithmic and computational problems. Every problem will present a new challenge, and every successful submission will bring your team one step closer to the top of the leaderboard.",
          "Success will require more than coding ability. Strategy, accuracy, time management, teamwork, and persistence will be key to staying ahead of the competition.",
        ],
      },
      {
        title: "Compete as a team. Rise together.",
        paragraphs: [
          "IUPC 2027 is a team-based programming contest where collaboration matters. Work together. Divide the problems. Analyze the possibilities. Debug under pressure. Find the optimal solution. Make every submission count.",
          "With the clock running and the leaderboard constantly changing, every minute matters and every problem can make the difference. Teams will be ranked according to the official contest scoring and ranking rules, with the contest platform providing problem statements, submission facilities, contest information, and live scoreboard updates.",
        ],
      },
      {
        title: "Who can participate?",
        paragraphs: [
          "IUPC 2027 welcomes eligible students from recognized universities across Bangladesh who are ready to test their programming and problem-solving skills on a competitive platform. If you are passionate about programming, algorithms, technology, and challenges, this is your opportunity to step up and compete.",
          "Participants must complete the registration process within the announced deadline and comply with all official contest rules, eligibility requirements, and technical guidelines.",
        ],
      },
      {
        title: "Your code. Your team. Your challenge.",
        paragraphs: [
          "IUPC 2027 is built to celebrate problem solvers, innovators, and passionate programmers. It is an opportunity to step outside the classroom, put your knowledge to the test, compete with talented students from across the country, and experience the excitement of solving problems against the clock.",
        ],
      },
    ],
    aims: [
      "Challenge students with exciting and intellectually demanding problems.",
      "Strengthen algorithmic, logical, and computational thinking.",
      "Enhance programming and problem-solving skills through real-time competition.",
      "Develop the ability to analyze and solve problems efficiently under time constraints.",
      "Build teamwork, communication, and collaborative problem-solving skills.",
      "Create opportunities for students to compete, perform, and excel.",
      "Connect programming enthusiasts from universities across Bangladesh.",
      "Inspire the next generation of competitive programmers and technology innovators.",
    ],
  },

  /** Teams entered so far: [team name, institution]. */
  teams: [
    ["AIUB_Catalyst", "American International University-Bangladesh"],
    ["Aiub_Elegance", "American International University-Bangladesh"],
    ["AIUB_Emptyness", "American International University-Bangladesh"],
    ["AIUB_Zero", "American International University-Bangladesh"],
    ["CoU_Predictable", "Comilla University"],
    ["GUB_Catalan", "German University Bangladesh"],
    ["IIUC_MARK_US", "International Islamic University Chittagong"],
    ["IIUC_ThreeFumblers", "International Islamic University Chittagong"],
    ["IIUC_ThreePointers", "International Islamic University Chittagong"],
    ["IIUSTB_PyRats", "International Islami University of Science and Technology Bangladesh"],
    ["IIUSTB_RubidCPP", "International Islami University of Science and Technology Bangladesh"],
    ["IUT_Team1", "Islamic University of Technology"],
    ["IUT_Team2", "Islamic University of Technology"],
    ["IUT_Team3", "Islamic University of Technology"],
    ["IUT_Team4", "Islamic University of Technology"],
    ["IUT_Team5", "Islamic University of Technology"],
    ["IUT_Team6", "Islamic University of Technology"],
    ["NEUB_LastTry", "North East University Bangladesh"],
    ["NEUB_Phoenix", "North East University Bangladesh"],
    ["NUBTK $(^w^)$", "Northern University of Business and Technology Khulna"],
    ["PrimeU_LogicLess", "Prime University"],
    ["RMU CodePhantoms", "Rabindra Maitree University"],
    ["SIU_Deadlock", "Sylhet International University"],
    ["sorry_IIUC", "International Islamic University Chittagong"],
    ["UITS_Sacrificial_Pieces", "University of Information Technology & Sciences"],
    ["UIU_Entropy", "United International University"],
    ["UIU_Epok", "United International University"],
    ["UIU_Grovestreet", "United International University"],
    ["Vincere_Aut_mori", "Stamford University Bangladesh"],
    ["WUB_404_Solution_Not_Found", "World University of Bangladesh"],
    ["WUB_Garbage_Value", "World University of Bangladesh"],
    ["WUB_PROVIDENCE", "World University of Bangladesh"],
  ] as [string, string][],

  /** Short names for the institution badges. */
  abbreviations: {
    "American International University-Bangladesh": "AIUB",
    "Comilla University": "CoU",
    "German University Bangladesh": "GUB",
    "International Islamic University Chittagong": "IIUC",
    "International Islami University of Science and Technology Bangladesh": "IIUSTB",
    "Islamic University of Technology": "IUT",
    "North East University Bangladesh": "NEUB",
    "Northern University of Business and Technology Khulna": "NUBTK",
    "Prime University": "PrimeU",
    "Rabindra Maitree University": "RMU",
    "Sylhet International University": "SIU",
    "University of Information Technology & Sciences": "UITS",
    "United International University": "UIU",
    "Stamford University Bangladesh": "Stamford",
    "World University of Bangladesh": "WUB",
  } as Record<string, string>,

  steps: [
    {
      title: "Create your coach account",
      role: "coach",
      text: "One faculty member registers as coach for the institution. That account enters and manages all of its teams.",
      points: [
        "Fill in your details, choose your institution from the list (or type it if it is missing) and upload your photo.",
        "Accept the terms and complete the security check.",
      ],
      link: { label: "Register as coach", href: iupcLinks.register },
    },
    {
      title: "Verify your email",
      role: "coach",
      text: "A 6-digit code is emailed to you. Type it in to activate the account.",
      points: [
        "No email after a few minutes? Check Spam or Promotions, or press Resend.",
        "Use an address you read often, and keep the password somewhere safe.",
      ],
    },
    {
      title: "Sign in to your dashboard",
      role: "coach",
      text: "Sign in with your email and password any time. The dashboard shows every team you have entered and where each one stands.",
      points: ["Forgot the password? Use “Forgot password?” on the sign-in page to reset it by email."],
      link: { label: "Coach login", href: iupcLinks.login },
    },
    {
      title: "Register your teams",
      role: "coach",
      text: "Choose Register New Team, give the team a name and enter all 3 students. Enter each team separately; you can register more than one.",
      points: [
        "A student can be in one team only. The site refuses a student already entered in another team.",
        "You can edit a team until the organizers decide on it.",
        "Download any team as Excel or PDF from its page to keep a copy.",
      ],
    },
    {
      title: "Selection",
      role: "organizers",
      text: "The organizers review entries institution by institution and give each team a decision. You will see it on your dashboard.",
      points: [
        "Initially Selected: your team has a place, and payment opens.",
        "Waitlisted: held in reserve, and selected if a place opens up.",
        "Rejected: not selected this time.",
      ],
    },
    {
      title: "Pay the registration fee",
      role: "coach",
      payment: true,
      text: "Only for a team marked Initially Selected. Send BDT 6,000 by bKash Send Money, then submit the transaction on the team’s payment page.",
      points: [
        "Submit your bKash sender number, the TrxID from the confirmation SMS and the amount sent.",
        "One payment per team. Pay for each selected team separately.",
      ],
    },
    {
      title: "Payment verified, team registered",
      role: "organizers",
      text: "An organizer checks every payment by hand. Once it is confirmed, the team shows Registered and its place is secured.",
      points: ["If a payment is not accepted, the payment page says so and you can submit again."],
    },
    {
      title: "Contest day",
      role: "everyone",
      text: "Follow the Notice Board and your dashboard for the reporting time, the venue arrangements and anything to bring.",
      points: [],
      /** Opens the Notices tab. */
      tab: { label: "Notice board", tab: "notices", url: "iupc.sub.edu.bd/notices" },
    },
  ] as {
    title: string
    role: "coach" | "organizers" | "everyone"
    text: string
    points: string[]
    payment?: boolean
    link?: { label: string; href: string }
    tab?: { label: string; tab: string; url: string }
  }[],

  fee: "BDT 6,000",

  checklists: {
    coach: [
      "Full name and mobile number (01XXXXXXXXX)",
      "An email address you check regularly",
      "Institution name, and your department or designation",
      "T-shirt size",
      "A passport-size photo",
      "A password of at least 8 characters",
    ],
    student: [
      "Full name, email address and mobile number",
      "University student ID",
      "Department, and semester or year",
      "T-shirt size",
      "A passport-size photo",
      "Codeforces and VJudge handles (optional)",
    ],
  },

  rules: [
    {
      title: "General",
      items: [
        "SUB IUPC 2027 is an inter-university programming contest organized by the Department of Computer Science and Engineering, State University of Bangladesh.",
        "The contest will be conducted as an on-site team programming competition.",
        "Participation in the contest constitutes acceptance of these Rules & Regulations and any additional instructions issued by the Organizing Committee.",
      ],
    },
    {
      title: "Team Composition",
      items: [
        "Each team shall consist of one Coach and three (3) contestants.",
        "All team members must represent the same university/institution.",
        "A contestant may participate in only one team.",
        "A university may register multiple teams, subject to the capacity and conditions determined by the Organizing Committee.",
        "Team composition must be finalized within the registration period.",
      ],
    },
    {
      title: "Eligibility",
      items: [
        "Participants must be currently enrolled students (undergraduate & postgraduate) of the university they represent.",
        "Participants must carry valid university/student identification.",
        "The Organizing Committee reserves the right to verify the eligibility and institutional affiliation of any participant.",
        "Submission of false or misleading information may result in cancellation of registration or disqualification.",
      ],
    },
    {
      title: "Contest Procedure",
      items: [
        "Each team will receive a set of programming problems.",
        "Teams will solve the problems during the designated contest period.",
        "Solutions must be submitted through the official online judging system.",
        "All submissions will be evaluated using the official test data.",
        "The Jury’s interpretation of the problem statements and the official judging system’s results shall be authoritative.",
      ],
    },
    {
      title: "During the Contest",
      items: [
        "The main contest is scheduled for 5 hours.",
        "Team members may communicate with their own teammates.",
        "Communication with other teams during the contest is prohibited.",
        "Participants may communicate with authorized contest officials regarding administrative or technical matters.",
        "Sharing source code, solutions, algorithms, or other contest-related information with another team is prohibited.",
        "Access is restricted to https://toph.co only; visiting other sites is prohibited.",
      ],
    },
    {
      title: "Scoring and Ranking",
      items: [
        "Teams will primarily be ranked according to the number of problems successfully solved.",
        "Among teams solving the same number of problems, the team with the lower total penalty time will be placed higher.",
        "The penalty calculation method will be announced before the contest.",
        "In the event of a tie, the predefined tie-breaking mechanism of the contest system/Jury will be applied.",
      ],
    },
    {
      title: "Programming Languages",
      items: [
        "The programming languages supported by the contest will be announced by the Organizing Committee before the contest.",
      ],
    },
    {
      title: "Workstation and Equipment",
      items: [
        "Each team will be assigned a designated workstation.",
        "Teams shall use only the hardware, software, and network facilities authorized by the Organizing Committee.",
        "Participants must not tamper with contest hardware, software, network infrastructure, or the judging system.",
        "Technical problems must immediately be reported to the designated contest officials.",
      ],
    },
    {
      title: "Jury and Organizing Committee",
      items: [
        "The Jury shall be responsible for problem interpretation and judging-related decisions.",
        "The Organizing Committee shall be responsible for contest administration, logistics, venue management, and participant coordination.",
        "The Organizing Committee may issue additional instructions where necessary.",
        "In case of unforeseen technical or operational circumstances, the Organizing Committee may modify the contest procedure or schedule.",
        "Decisions of the Jury and Organizing Committee concerning contest administration and rules shall be final.",
      ],
    },
    {
      title: "Awards and Certificates",
      items: [
        "Awards and certificates will be presented according to the official award structure announced by the Organizing Committee.",
      ],
    },
    {
      title: "Acceptance",
      items: [
        "By registering for and participating in SUB IUPC 2027, contestants and participating institutions agree to comply with these Rules & Regulations and all official instructions issued by the Organizing Committee.",
        "The Organizing Committee reserves the right to amend or clarify these rules when necessary. Significant changes will be communicated to registered teams through official communication channels.",
      ],
    },
  ],

  notices: [
    {
      day: "22",
      month: "Aug 2026",
      isNew: true,
      title: "Registration is open for IUPC 2027!",
      text: "The wait is over! IUPC 2027 is coming to State University of Bangladesh (SUB)! Get ready for the ultimate battle of logic, algorithms, and programming excellence! Think fast. Code smart. Solve harder. Rise to the top. The Department of Computer Science and Engineering (CSE), [rest of the notice].",
      href: iupcLinks.notices,
    },
  ],
  noticesHint: "Reporting time, venue arrangements and what to bring on contest day will be posted here.",

  archive: [
    {
      year: "2027",
      current: true,
      title: "SUB IUPC 2027",
      meta: "Contest day 16 Jan 2027, State University of Bangladesh",
      places: [{ place: "Status", team: "Registration open" }],
      note: "32 teams entered so far.",
    },
    {
      year: "2019",
      title: "BrainCraft Ltd-SUB Inter-University Programming Contest 2019",
      meta: "Two-day contest at the SUB permanent campus, South Purbachal",
      places: [
        { place: "Champion", team: "BUET BloodHound" },
        { place: "1st runner-up", team: "BUET KnightMare" },
        { place: "2nd runner-up", team: "BUET Upside_Down" },
      ],
      note: "109 teams from 50 universities. A 14-member judging panel was led by Professor Dr Mohammad Kaykobad of BUET.",
    },
    {
      year: "2017",
      title: "SUB Inter University Programming Contest 2017",
      meta: "Held on 18 Feb 2017",
      places: [
        { place: "Champion", team: "[Team name]" },
        { place: "1st runner-up", team: "[Team name]" },
        { place: "2nd runner-up", team: "[Team name]" },
      ],
      note: "[Number of teams and other highlights.]",
    },
    {
      year: "2016",
      title: "SUB Inter-University Programming Contest 2016",
      meta: "Held on 27 Feb 2016 at SUB, the second IUPC hosted by the department",
      places: [
        { place: "Champion", team: "SUST_ron-O" },
        { place: "1st runner-up", team: "BUET Rayo" },
        { place: "2nd runner-up", team: "NSU BugLovers" },
      ],
      note: "100 teams in a five-hour contest. A 15-member judging panel was led by Professor Dr Mohammad Kaykobad of BUET.",
    },
  ] as {
    year: string
    current?: boolean
    title: string
    meta: string
    places: { place: string; team: string }[]
    note: string
  }[],

  faqs: [
    {
      q: "Who can take part?",
      a: "Currently enrolled undergraduate and postgraduate students of recognized universities in Bangladesh. Each team has three contestants and one coach, all from the same university.",
    },
    {
      q: "Who registers the team?",
      a: "A faculty member registers as coach for the institution. The coach account enters and manages all of that institution’s teams.",
    },
    {
      q: "Can one university send more than one team?",
      a: "Yes. A university may register multiple teams, subject to the capacity and conditions set by the Organizing Committee. A student can be in one team only.",
    },
    {
      q: "How much is the fee and when do we pay?",
      a: "BDT 6,000 per team, paid by bKash Send Money to 01766663563. Pay only after your team is marked Initially Selected, and before the payment deadline on 3 Jan 2027.",
    },
    {
      q: "What happens if our team is waitlisted?",
      a: "Waitlisted teams are held in reserve and selected if a place opens up. You will see the decision on your dashboard.",
    },
    {
      q: "Where does the contest run, and for how long?",
      a: "On site at State University of Bangladesh, on 16 Jan 2027. The main contest runs for 5 hours, and access is restricted to https://toph.co only.",
    },
    {
      q: "Which programming languages can we use?",
      a: "The Organizing Committee will announce the supported languages before the contest.",
    },
    { q: "Is there a mock contest?", a: "Yes. The mock test is on 15 Jan 2027, the day before the contest." },
  ],

  contact: {
    venue: "State University of Bangladesh, Dhaka",
    facebook: { label: "facebook.com/subedubd", href: "https://www.facebook.com/subedubd" },
  },

  band: {
    title: "Ready to compete?",
    text: "Register your team for SUB IUPC 2027 and represent your university.",
  },
}

export type IupcTabId = (typeof iupcPage.tabs)[number]["id"]

/** Everything the IUPC page shows: the page content and the contest site links. */
export type IupcContent = { page: typeof iupcPage; links: typeof iupcLinks }
