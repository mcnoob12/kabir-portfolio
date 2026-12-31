export interface AwardItem {
  id: number;
  title: string;
  result: string;
  organization: string;
  date: string;
  summary: string;
  folder: string;
  photoCount: number;
}

export interface CertificateItem {
  id: number;
  name: string;
  organization: string;
  issueDate: string;
  category: "AI & Tech" | "Dev & Systems" | "Finance & Other";
  featured?: boolean;
  credentialUrl: string;
}

export const ABOUT_PARAGRAPHS = [
  "I'm Kabir Saini, a 17-year-old 12th-grade student in Noida studying Physics, Chemistry, Mathematics, and Computer Science. I learn best by building, breaking, and testing things in the real world rather than just reading theory.",
  "Ever since I was a kid, I've been taking apart electronics to see how circuits and components actually work — repairing broken gadgets, salvaging parts, and wiring up small Arduino builds with way too many soldering irons on my desk.",
  "On the software side, I write code, build competition prototypes, and explore how AI connects with hardware and everyday tools. Outside of tech, I follow equities, business models, and FinTech — studying why markets move and how technology reshapes finance.",
];

export const EDUCATION = {
  school: "Cambridge School Greater Noida",
  program: "Class VI – XII · PCM + Computer Science",
  period: "5+ Years",
  note: "Focused on hands-on Physics & Chemistry practicals, computer science, and inter-school tech competitions.",
};

export const HARDWARE_BENCH = [
  {
    code: "HW-01",
    title: "Microcontrollers & Prototyping",
    detail:
      "Tinkering with Arduinos, sensors, breadboards, and small embedded experiments where software meets physical circuits.",
  },
  {
    code: "HW-02",
    title: "Teardowns, Repair & Soldering",
    detail:
      "Opening up broken consumer electronics to trace circuits, diagnose faults, salvage usable components, and solder them into new builds.",
  },
  {
    code: "HW-03",
    title: "Lab Practicals & Experiments",
    detail:
      "Hands-on Physics and Chemistry lab work — testing hypotheses, measuring real-world behavior, and observing concepts directly.",
  },
  {
    code: "SW-04",
    title: "Code, AI & App Prototypes",
    detail:
      "Writing Python and web code, competing in national coding leagues, and building functional AI/health/SDG prototypes under hackathon deadlines.",
  },
];

export const TOOLKIT_GROUPS = [
  {
    label: "Hardware & Lab",
    items: [
      "Arduino",
      "Soldering & Rework",
      "Circuit Diagnostics",
      "Gadget Teardowns",
      "Component Salvage",
      "Physics & Chem Labs",
    ],
  },
  {
    label: "Code & Systems",
    items: [
      "Python",
      "SQL",
      "Git & GitHub",
      "GitHub Actions",
      "App Prototyping",
      "System Admin Basics",
    ],
  },
  {
    label: "AI & Finance",
    items: [
      "Generative AI Workflows",
      "Data Science Basics",
      "Equity Markets",
      "FinTech Research",
      "Crypto & Custody",
      "UI/UX Prototyping",
    ],
  },
];

export const MARKET_NOTES = [
  {
    label: "Equities & Business",
    metric: "DAILY",
    detail:
      "Following earnings, business fundamentals, macroeconomic shifts, and how technology compounds company growth.",
  },
  {
    label: "FinTech & AI",
    metric: "FOCUS",
    detail:
      "Tracking where software, automation, and AI intersect with trading, payments, and modern financial infrastructure.",
  },
  {
    label: "Crypto Field Lesson",
    metric: "WAZIRX",
    detail:
      "Traded crypto early, lost it all in the WazirX debacle — permanent, real-world tuition in counterparty risk and 'not your keys, not your coins.'",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 9,
    title: "National Coding League '24",
    result: "Top 100 / 5,275 Teams",
    organization: "Scaler School of Technology",
    date: "May 2024",
    summary:
      "Qualified for the North/South Regional Semi-finals of the National Coding League, placing in the top 100 out of 5,275 competing teams nationwide.",
    folder: "09-national-coding-league",
    photoCount: 2,
  },
  {
    id: 7,
    title: "Appathon — Annual Science & Tech Fest",
    result: "1st Place (Prelims & Finals)",
    organization: "Cambridge School Srinivaspuri",
    date: "Oct 2024",
    summary:
      "Won 1st position in both preliminary and final rounds by designing and building an application focused on digital health and well-being.",
    folder: "07-appathon",
    photoCount: 4,
  },
  {
    id: 5,
    title: "Innovate4Change — App Making",
    result: "2nd Place",
    organization: "Lotus Valley International School",
    date: "Aug 2024",
    summary:
      "Secured 2nd place building AI-backed app prototypes addressing UN Sustainable Development Goals including Good Health, Quality Education, and Climate Action.",
    folder: "05-innovate4change",
    photoCount: 4,
  },
  {
    id: 3,
    title: "App Making — Code Wars (SUPERNOVA '23)",
    result: "1st Place",
    organization: "Vishwa Bharti School Greater Noida",
    date: "Oct 2023",
    summary:
      "Clinched 1st position in the inter-school Code Wars app-making competition, collaborating to design and ship a working prototype on the clock.",
    folder: "03-app-making-code-wars",
    photoCount: 2,
  },
  {
    id: 2,
    title: "Techno Trivia Showdown — IT Quiz",
    result: "1st Place",
    organization: "Khaitan School Noida",
    date: "Nov 2023",
    summary:
      "Took 1st position in the inter-school IT quiz at Panchatatvam '23 (Khaitan Fest 2023–24).",
    folder: "02-techno-trivia",
    photoCount: 3,
  },
  {
    id: 10,
    title: "Verve '23 — Technika QuizIT",
    result: "1st Place",
    organization: "Cambridge School Indirapuram",
    date: "Aug 2023",
    summary:
      "Won 1st place in the inter-school Technika QuizIT competition covering computing, hardware, and tech history.",
    folder: "10-verve-technika",
    photoCount: 2,
  },
  {
    id: 1,
    title: "Chudamani Ratnam Award",
    result: "2nd Prelims · 4th Finals · Cash Prize",
    organization: "The Cambridge Schools",
    date: "Oct 2023",
    summary:
      "Secured 2nd in prelims at Cambridge School Greater Noida and 4th in the inter-branch finals at Indirapuram, winning a cash prize for science exhibition innovation.",
    folder: "01-chudamani-ratnam",
    photoCount: 5,
  },
  {
    id: 4,
    title: "Battle of Brains — Technolympics '23",
    result: "2nd Place",
    organization: "Cambridge School Noida",
    date: "Sep 2023",
    summary:
      "Finished 2nd in the inter-school IT quiz at Technolympics '23.",
    folder: "04-it-quiz-technolympics",
    photoCount: 3,
  },
  {
    id: 8,
    title: "Green School Program & Climate Quiz",
    result: "Participant",
    organization: "Centre for Science and Environment · IHC",
    date: "Jan 2024",
    summary:
      "Represented school at the India Habitat Centre for CSE's Green School Program and competed in THE BOUT GSP Annual Quiz on Climate Change.",
    folder: "08-bout-gsp-climate",
    photoCount: 3,
  },
  {
    id: 6,
    title: "Narrative Photography",
    result: "Participant",
    organization: "Cambridge School Greater Noida",
    date: "Aug 2023",
    summary:
      "Participated in the inter-school Narrative Photography competition exploring visual storytelling.",
    folder: "06-narrative-photography",
    photoCount: 1,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 5,
    name: "Python for Data Science, AI & Development",
    organization: "IBM · Coursera",
    issueDate: "May 2024",
    category: "AI & Tech",
    featured: true,
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/A64YMT6MAYCE",
  },
  {
    id: 6,
    name: "National Coding League (Regional Qualification)",
    organization: "Scaler School of Technology",
    issueDate: "May 2024",
    category: "Dev & Systems",
    featured: true,
    credentialUrl: "https://moonshot.scaler.com/s/sl/zmwzmu_zpQ",
  },
  {
    id: 1,
    name: "Foundations of Stock Trading",
    organization: "PW Skills",
    issueDate: "Dec 2024",
    category: "Finance & Other",
    featured: true,
    credentialUrl:
      "https://pwskills.com/learn/certificate/d78c43a0-7281-4ef6-9d30-43c27f735135",
  },
  {
    id: 22,
    name: "Career Essentials in GitHub Professional Certificate",
    organization: "GitHub · LinkedIn",
    issueDate: "Jan 2025",
    category: "Dev & Systems",
    featured: true,
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/456e66ff1de8a830af817f991c83df0769d46b29f6d4dbf76bc60a3d0990f1af?trk=share_certificate",
  },
  {
    id: 23,
    name: "Career Essentials in Generative AI",
    organization: "Microsoft · LinkedIn",
    issueDate: "Jan 2025",
    category: "AI & Tech",
    featured: true,
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/922a9ef309e606c5c621f4335a6e21c8d3a020a4d3169ea656bf989f6a6f1d34",
  },
  {
    id: 24,
    name: "Career Essentials in System Administration",
    organization: "Microsoft · LinkedIn",
    issueDate: "Feb 2025",
    category: "Dev & Systems",
    featured: true,
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/54778a81e510a1cc0afc0825417ef4b3701cc3de05ec50ed264b1c96a928c76e?trk=share_certificate",
  },
  {
    id: 21,
    name: "Virtual Agents — Certificate of Completion",
    organization: "BeMyApp",
    issueDate: "Jan 2025",
    category: "AI & Tech",
    credentialUrl:
      "https://www.virtualbadge.io/certificate-validator?credential=c9b708e9-73f3-40d1-b004-ac844ef3d562",
  },
  {
    id: 11,
    name: "Basics of Cybersecurity",
    organization: "Udemy",
    issueDate: "Dec 2024",
    category: "Dev & Systems",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-2ba266a7-54b0-4645-b9ab-15377f955fdc/",
  },
  {
    id: 17,
    name: "Practical GitHub Actions",
    organization: "LinkedIn Learning",
    issueDate: "Jan 2025",
    category: "Dev & Systems",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/b169c95f7d43d69c8861c2443554e929cd8480860beca6c709b1bee8cee87884",
  },
  {
    id: 15,
    name: "Practical GitHub Copilot",
    organization: "LinkedIn Learning",
    issueDate: "Jan 2025",
    category: "AI & Tech",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/93b02d8f7ed1088938baf1b26f3f4ffa917aee42e2ee4c2a0048f80169230ea8",
  },
  {
    id: 14,
    name: "Practical GitHub Project Management & Collaboration",
    organization: "LinkedIn Learning",
    issueDate: "Jan 2025",
    category: "Dev & Systems",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/3892c111d06ee601c2d49657c30c196496e5ae962f9005898319fdc5a839e3ae",
  },
  {
    id: 16,
    name: "Practical GitHub Code Search",
    organization: "LinkedIn Learning",
    issueDate: "Jan 2025",
    category: "Dev & Systems",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/890bc703986c2cb209ed9ef9f529f2ab7151ed807eb7979242e64905b60103b0",
  },
  {
    id: 18,
    name: "Introduction to Artificial Intelligence",
    organization: "LinkedIn Learning",
    issueDate: "Jan 2025",
    category: "AI & Tech",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/edda84fc6db746b27510b8f3e357184fb441fb44d2caa68fe2957be9a3f83edd",
  },
  {
    id: 20,
    name: "Ethics in the Age of Generative AI",
    organization: "LinkedIn Learning",
    issueDate: "Jan 2025",
    category: "AI & Tech",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/fa5c8522f5292f7c10f1883557c1d7f5eff39e599eb6970a01caecc26376a26e",
  },
  {
    id: 25,
    name: "AI in the Classroom",
    organization: "Canva",
    issueDate: "Apr 2025",
    category: "AI & Tech",
    credentialUrl:
      "https://canva.com/designschool/certification-award/d3b7cb4e-8605-4199-acfc-674b13a910dc",
  },
  {
    id: 2,
    name: "SQL (Structured Query Language)",
    organization: "Programming Hub",
    issueDate: "Apr 2024",
    category: "Dev & Systems",
    credentialUrl: "https://programminghub.io/certificates",
  },
  {
    id: 4,
    name: "Basic Python",
    organization: "Programming Hub",
    issueDate: "Apr 2024",
    category: "Dev & Systems",
    credentialUrl: "https://programminghub.io/certificates",
  },
  {
    id: 9,
    name: "UI/UX Design",
    organization: "Programming Hub",
    issueDate: "Jul 2024",
    category: "Finance & Other",
    credentialUrl: "https://programminghub.io/certificates",
  },
];
