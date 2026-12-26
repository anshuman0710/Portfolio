export const SITE_CONFIG = {
  name: "Anshuman Mishra",
  firstName: "Anshuman",
  lastName: "Mishra",
  initials: "AM",
  roleLine: "SOFTWARE DEVELOPER · BACKEND DEVELOPER · GENERATIVE AI",
  heroTagline:
    "I build scalable systems, intelligent applications, and digital experiences.",
  heroInstitution: "B.TECH INFORMATION TECHNOLOGY",
  heroClass: "NIT JALANDHAR · CLASS OF 2028",
  heroBottomLeft: "SCROLL TO DISCOVER",
  heroBottomRight: "BUILDING THROUGH CODE & CURIOSITY",
  bio: "I'm Anshuman, a third-year Information Technology student at Dr. B R Ambedkar National Institute of Technology, Jalandhar (CGPA 8.40), passionate about building scalable backend systems, real-time applications, and intelligent AI-powered products. I enjoy transforming complex problems into elegant, practical digital experiences.",
  location: "Punjab, India",
  phone: "+91-9519910835",
  email: "mishra123anshuman@gmail.com",
  github: "https://github.com/anshuman0710",
  linkedin: "https://linkedin.com/in/anshuman-mishra-33271a335",
  leetcode: "https://leetcode.com/anshuman0711",
  portraitSrc: "/images/hero-portrait.jpg?v=2",
  portraitLightSrc: "/images/hero-portrait-light.jpg",
  portraitAlt: "Anshuman Mishra - Software Developer",
  resumeUrl:
    "https://drive.google.com/file/d/15vjL0j0_PCv89R5l4Xgnp5f2yVxFnBXS/view?usp=drivesdk",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Project", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Technologies", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const DISCIPLINES = [
  {
    index: "01",
    title: "Engineering",
    description:
      "Designing and developing scalable backend systems and full-stack applications.",
  },
  {
    index: "02",
    title: "Exploration",
    description:
      "Exploring AI, machine learning, RAG and emerging technologies.",
  },
  {
    index: "03",
    title: "Problem Solving",
    description:
      "Strengthening fundamentals through algorithms and competitive programming.",
  },
] as const;

export interface StatItem {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export const ENGINEERING_SNAPSHOT: StatItem[] = [
  { value: 600, suffix: "+", label: "DSA Problems Solved" },
  { value: 1700, suffix: "+", label: "LeetCode Rating" },
  { value: 8.4, suffix: "", decimals: 2, label: "Academic CGPA" },
  { value: 2028, suffix: "", label: "Graduation Year" },
];

export interface ProjectCaseStudy {
  id: string;
  index: string;
  category: string;
  title: string;
  headline: string;
  summary: string;
  problem: string;
  approach: string;
  architecture: string[];
  features: string[];
  stack: string[];
  githubUrl: string;
  githubLabel: string;
  liveUrl?: string;
  image?: string;
  flagship?: boolean;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "codesync",
    index: "01",
    category: "REAL-TIME ENGINEERING",
    title: "CodeSync",
    headline: "Building Together, In Real Time.",
    summary:
      "A real-time collaborative coding and technical interview platform supporting 10+ concurrent users, multi-user sessions, integrated chat, and host-controlled permissions.",
    problem:
      "Technical interviews and pair-programming sessions frequently bounce between separate editors, chat windows, and execution environments - breaking focus and slowing down collaborative problem solving.",
    approach:
      "Built a unified room-based workspace using Socket.io and Monaco Editor with syntax highlighting, 4+ language support, session timers, and JWT-authenticated backend APIs backed by optimized MongoDB queries.",
    architecture: [
      "Socket.io room-scoped event synchronization across 10+ concurrent users",
      "Host-controlled editing permissions and session timers designed for interview scenarios",
      "JWT-authenticated Node.js & Express backend APIs with optimized MongoDB query handling",
      "Embedded Monaco Editor supporting syntax highlighting, 4+ languages, and integrated room chat",
    ],
    features: [
      "10+ concurrent user sync",
      "Live cursor & selection sync",
      "4+ language support",
      "Host-controlled permissions",
      "Session timers",
      "Integrated real-time chat",
      "JWT authentication",
      "Interview mode",
    ],
    stack: [
      "React",
      "Socket.io",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Monaco Editor",
    ],
    githubUrl: "https://github.com/anshuman0710/CodeSync",
    githubLabel: "View Source on GitHub",
    liveUrl: "https://codesync.anshumanmishra.me",
    image: "/images/project-velox.jpg",
    flagship: true,
  },
  {
    id: "kairo",
    index: "02",
    category: "GENERATIVE AI",
    title: "Kairo",
    headline: "Intelligent Legal Assistance.",
    summary:
      "An AI-powered civic-tech and legal awareness platform enabling petition creation, signing, and context-aware legal assistance with 3-tier role-based access control.",
    problem:
      "Navigating legal procedures, drafting formal petitions, and organizing civic grievance records can feel intimidating and opaque for everyday citizens seeking reliable help.",
    approach:
      "Engineered a full-stack Next.js platform paired with Supabase, Firebase Auth, and Groq API - running a RAG pipeline with vector embeddings and semantic search over legal documents for accurate, low-latency responses.",
    architecture: [
      "Full-stack Next.js platform supporting petition creation, signing, and 3 role-based access control",
      "RAG pipeline leveraging vector embeddings and semantic search over legal documents",
      "Groq API inference powering accurate, context-aware legal assistance responses",
      "Scalable backend workflows with Supabase and Firebase Auth tuned for low-latency retrieval",
    ],
    features: [
      "3 role-based access control",
      "Legal petition creation & signing",
      "RAG with vector embeddings",
      "Semantic legal search",
      "Context-aware AI Q&A",
      "Public civic grievances",
    ],
    stack: [
      "Next.js",
      "Supabase",
      "Firebase Auth",
      "Groq API",
      "RAG",
      "Vector Embeddings",
    ],
    githubUrl: "https://github.com/anshuman0710",
    githubLabel: "Explore GitHub Profile",
    liveUrl: "https://kairo.anshumanmishra.me",
    image: "/images/project-nocturne.jpg",
  },
  {
    id: "cinemind",
    index: "03",
    category: "MACHINE LEARNING",
    title: "CineMind",
    headline: "A Smarter Way to Discover Movies.",
    summary:
      "A content-based movie recommendation system built in Python that processes 4800+ movie entries to suggest 5 similar films per input using Bag-of-Words and cosine similarity.",
    problem:
      "Endless streaming catalogs create decision fatigue when recommendations depend solely on opaque popularity rankings instead of what actually defines a film's feel.",
    approach:
      "Processed 4800+ movie entries with Pandas, generated tag vectors from 4+ metadata features (genres, keywords, cast, overview), and ranked top 5 recommendations via Bag-of-Words vectorization and cosine similarity in Streamlit.",
    architecture: [
      "Data preprocessing over 4800+ movie entries using Pandas and Scikit-learn",
      "Tag vector generation combining 4+ metadata features per film",
      "Bag-of-Words vectorization paired with cosine similarity ranking",
      "Interactive Streamlit web interface returning 5 similar movies per input",
    ],
    features: [
      "4800+ movies processed",
      "5 similar movies per input",
      "4+ metadata features",
      "Bag-of-Words vectorization",
      "Cosine similarity scoring",
      "Streamlit interface",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    githubUrl: "https://github.com/anshuman0710",
    githubLabel: "Explore GitHub Profile",
    image: "/images/project-aether.jpg",
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: "flyrank",
    tag: "Internship Experience",
    badge: "Backend & Data",
    period: "July – August 2026",
    company: "FlyRank AI",
    role: "Backend Development Intern",
    summary:
      "Built reliable backend APIs and resilient web scraping pipelines powering production data workflows.",
    highlights: [
      "Developed RESTful APIs using Node.js and Express.js, implementing CRUD operations, database integration, authentication, and error handling.",
      "Built a web scraping pipeline using Node.js and Cheerio incorporating caching, rate limiting, data normalization, validation, and failure handling.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Authentication",
      "Cheerio",
      "Caching & Rate Limiting",
    ],
  },
  {
    id: "cybernauts",
    tag: "Co-Curricular Leadership",
    badge: "Community",
    period: "Feb 2025 – Present",
    company: "Cybernauts Society",
    role: "Society Member · NIT Jalandhar",
    summary:
      "Contributing to the campus developer community through hands-on workshops and programming contests.",
    highlights: [
      "Conducted 5+ technical workshops and competitions on DSA and Web Development for 50+ students.",
    ],
    stack: ["DSA", "Web Development", "Workshops", "Community"],
  },
] as const;

export const EDUCATION = {
  institution: "Dr. B R Ambedkar National Institute of Technology, Jalandhar",
  location: "Punjab, India",
  degree: "Bachelor of Technology",
  branch: "Information Technology",
  status: "Third-Year Undergraduate Student",
  period: "Aug 2024 – Present",
  cgpa: "8.40",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Full Stack Development",
  ],
} as const;

export const ACHIEVEMENTS = [
  {
    index: "01",
    tag: "HACKATHON · FEB 2026",
    title: "Rekkathon 2026 Winner",
    description:
      "Secured 1st place among 52 selected teams nationwide at NIT Hamirpur (Team White Walkers) by developing an AI-powered civic-tech platform.",
  },
  {
    index: "02",
    tag: "NATIONAL HACKATHON",
    title: "HackMol 7.0 - Top 5",
    description:
      "5th place among 300+ registered teams at the national-level hackathon hosted at NIT Jalandhar.",
  },
  {
    index: "03",
    tag: "ENTRANCE EXAMINATION",
    title: "JEE Mains & JEE Advanced",
    description:
      "98.95 percentile in JEE Mains and JEE Advanced qualified.",
  },
] as const;

export interface SkillCategory {
  id: string;
  label: string;
  short: string;
  description: string;
  items: string[];
  color: string;
  position: [number, number, number];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Languages",
    short: "Languages",
    description: "Core languages for systems, algorithms, and full-stack software.",
    items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
    color: "#D98564",
    position: [-1.75, 0.72, 0.15],
  },
  {
    id: "frontend",
    label: "Frontend",
    short: "Frontend",
    description: "Responsive interfaces with modern React architecture and styling.",
    items: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS"],
    color: "#EAE7E0",
    position: [-0.95, -0.95, 0.45],
  },
  {
    id: "backend",
    label: "Backend",
    short: "Backend",
    description: "Scalable REST services, business logic, and reliable server workflows.",
    items: ["Node.js", "Express.js", "Flask", "FastAPI", "REST APIs"],
    color: "#D98564",
    position: [0.35, 0.92, -0.35],
  },
  {
    id: "databases",
    label: "Databases",
    short: "DB",
    description: "Structured relational modeling and flexible document stores.",
    items: ["MongoDB", "SQL", "DBMS", "Supabase"],
    color: "#C4B9AA",
    position: [1.35, -0.82, 0.2],
  },
  {
    id: "realtime",
    label: "API & Real-Time",
    short: "API",
    description: "REST integrations, live Socket.IO channels, and modern dev tooling.",
    items: ["REST APIs", "Socket.IO", "WebSockets", "Git", "GitHub", "VS Code"],
    color: "#E6A082",
    position: [1.82, 0.65, 0.0],
  },
  {
    id: "ai",
    label: "AI & ML",
    short: "AI",
    description: "Retrieval-augmented systems, LLM apps, and classical ML pipelines.",
    items: ["AI/ML Basics", "LangChain", "RAG", "Groq API", "Pandas", "Scikit-learn"],
    color: "#D98564",
    position: [0.0, -0.02, 0.72],
  },
  {
    id: "core-cs",
    label: "CS Fundamentals",
    short: "CS",
    description: "Enduring computer science foundations behind every system.",
    items: ["DSA", "OOP", "Operating Systems", "DBMS", "Full Stack Development"],
    color: "#A5A29D",
    position: [-1.25, -0.05, -0.65],
  },
];

export const JOURNEY_TIMELINE = [
  {
    year: "2024",
    title: "Beginning the Journey",
    description:
      "Started B.Tech in Information Technology at Dr. B R Ambedkar NIT Jalandhar.",
  },
  {
    year: "2025",
    title: "Building and Exploring",
    description:
      "Joined Cybernauts Society, led 5+ workshops, and built strong foundations in DSA and backend engineering.",
  },
  {
    year: "2026",
    title: "Expanding the Horizon",
    description:
      "Won Rekkathon 2026, interned at FlyRank AI as Backend Development Intern, and shipped CodeSync & Kairo.",
  },
  {
    year: "NEXT",
    title: "What's to Come",
    description:
      "Continuously learning, building better products, and seeking impactful software engineering opportunities.",
  },
] as const;

export const BEYOND_CODE = [
  {
    index: "01",
    title: "Problem Solving",
    text: "Breaking ambiguous challenges into clean, composable logic - whether in algorithms or real-world products.",
  },
  {
    index: "02",
    title: "Emerging Technologies",
    text: "Genuine curiosity for what shifts the frontier, from retrieval-augmented AI to modern real-time protocols.",
  },
  {
    index: "03",
    title: "Building Products",
    text: "Shipping software people can actually touch, collaborate inside, and rely on - not just isolated prototypes.",
  },
  {
    index: "04",
    title: "System Design",
    text: "Thinking beyond endpoints: data consistency, clean boundaries, backend resilience, and practical scale.",
  },
  {
    index: "05",
    title: "Intelligent Applications",
    text: "Blending classical engineering discipline with Generative AI to build context-aware, genuinely useful tools.",
  },
] as const;
