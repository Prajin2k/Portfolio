import {
  Boxes,
  Workflow,
  BookOpen,
  PanelsTopLeft,
  CodeXml,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";
export const email = "prajin2k@gmail.com",
  github = "https://github.com/Prajin2k",
  linkedin = "https://www.linkedin.com/in/prajin2k/",
  zenvloUrl = "https://zenvlo.com/";
export const summary =
  "B.E. Computer Science and Engineering student with enterprise CRM and SaaS internship experience, building secure full-stack applications, REST APIs and AI-powered features using React, TypeScript, NestJS, PostgreSQL and LLMs.";
export const certifications = [
  "NPTEL: Fundamentals of Generative AI and Large Language Models: Theory and Practice",
  "NPTEL: The Joy of Computing using Python",
] as const;
export const nav = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Articles",
  "Skills",
  "Education",
  "Lab",
  "Contact",
];
export const roles = [
  "Software & AI Developer",
  "Full-Stack Developer",
  "Backend Developer",
  "AI Application Developer",
];
export const school = "Government College of Technology, Coimbatore",
  degree = "B.E. Computer Science and Engineering · 2023–2027";
export const about = [
  [
    "Background",
    "I study Computer Science and Engineering at GCT, Coimbatore. My first full-stack projects connected React interfaces to Node.js APIs and MongoDB.",
  ],
  [
    "Current work",
    "At Zenvlo, I work across a SaaS CRM, from the filters a salesperson uses to the permissions that determine which records appear.",
  ],
  [
    "Engineering interests",
    "I like tracing a request through a system. Where should validation happen? Which records can an AI assistant use to answer a question?",
  ],
  [
    "Next steps",
    "I’m working toward a full-stack engineering role with a focus on backend architecture and AI applications. I use tests and debugging to learn how systems behave beyond the happy path.",
  ],
];
export const jobs = [
  {
    title: "Zenvlo CRM",
    role: "Software Developer Intern",
    time: "November 2026 – Present",
    place: "Remote",
    url: zenvloUrl,
    points: [
      "Develop React and TypeScript interfaces and NestJS REST APIs for enterprise CRM workflows, integrating TypeORM entities, PostgreSQL migrations, Redis-backed services and backend business logic across customer and sales modules.",
      "Implemented nine feature areas including project management, support tickets, customer quotes, notes, advanced filters, sales forecasting, reporting, keyboard shortcuts and a Groq-powered assistant for customer insights.",
      "Strengthen role-based access, tenant isolation, validation, duplicate prevention and error handling; verify integrations with Jest and browser workflows with Playwright, troubleshoot builds and collaborate through Git branches.",
    ],
    stack:
      "React TypeScript NestJS PostgreSQL TypeORM Redis Tailwind-CSS REST-APIs RBAC Multi-Tenant-Architecture Groq-API Jest Playwright Git",
  },
  {
    title: "BlueKode Academy",
    role: "Web Development Intern",
    time: "April 2026 – May 2026",
    place: "Coimbatore, Tamil Nadu",
    points: [
      "Developed a MERN AI research assistant with React interfaces, Express REST APIs, MongoDB models and JWT authentication; integrated document text extraction, AI summaries, contextual chat and quiz generation.",
      "Worked on asynchronous backend processing, API integration, database optimization, error handling and deployment preparation; debugged full-stack workflows, tested features and collaborated using Git.",
    ],
    stack: "React Node.js Express.js MongoDB JWT PDF.js Tesseract-OCR Groq-API Git",
  },
];
export const projects = [
  {
    title: "Zenvlo CRM",
    privateRepo: true,
    logo: "/logos/zenvlo.svg",
    logoAlt: "Zenvlo CRM logo",
    features: [
      "Customer summaries",
      "Support tickets",
      "PDF quotes",
      "Sales forecasting",
      "Kanban boards",
    ],
    icon: Boxes,
    kind: "Professional company project",
    tags: ["SaaS", "Backend", "Full-Stack"],
    problem:
      "Sales and support teams need customer context as work moves between departments.",
    solution:
      "Shared CRM workflows connect sales forecasts, support tickets and project delivery.",
    work: "I contributed to the AI assistant, quote PDFs, ticket history, Kanban boards and reporting APIs.",
    path: "React → NestJS → TypeORM → PostgreSQL, with Redis caching",
    challenge:
      "Customer summaries must respect tenant boundaries and each user’s record permissions. I applied access checks to the records used by the assistant.",
    stack: "React TypeScript NestJS PostgreSQL Redis TypeORM",
  },
  {
    title: "RepoDecode — AI Codebase Intelligence",
    slug: "ai-codebase-assistant",
    logo: "/logos/repodecode.svg",
    logoAlt: "RepoDecode logo",
    demo: "https://repodecode.vercel.app",
    features: [
      "Git repository ingestion",
      "Gemini vector embeddings & RAG",
      "SSE streaming & citations",
      "Monaco Editor & React Flow",
      "JWT auth & 46 backend tests",
    ],
    icon: Workflow,
    kind: "AI developer tools",
    tags: ["Developer Tools", "Artificial Intelligence", "Full-Stack"],
    problem:
      "Reading a directory tree alone makes it hard to follow a request across an unfamiliar repository.",
    solution:
      "Built a Node.js RAG pipeline for Git repository ingestion, Gemini embeddings, semantic retrieval and repository-aware AI chat with SSE streaming, source citations, Monaco code viewing and React Flow visualization.",
    work: "Reduced initial JavaScript from 204.46 KB to 36 KB (82.4%) and measured LCP from 5.77 s to 1.05 s in historical benchmarks; validated backend behavior with 46 automated tests and GitHub Actions CI.",
    path: "React Flow + Monaco → Node.js / Express → MongoDB + Gemini Embeddings → Groq LLM (SSE)",
    challenge:
      "A whole repository can exceed the model context window. Semantic RAG retrieval with Gemini embeddings and JWT repository ownership brings relevant code into each question.",
    stack: "React.js Node.js Express.js MongoDB Gemini-Embeddings Groq-API RAG React-Flow Monaco-Editor SSE JWT GitHub-Actions",
    url: github + "/RepoDecode",
  },
  {
    title: "Nexcript — AI Research Assistant",
    slug: "ai-research-assistant",
    logo: "/logos/nexcript.svg",
    logoAlt: "Nexcript logo",
    demo: "https://nexcript.vercel.app",
    url: github + "/Nexcript",
    features: [
      "PDF.js extraction & Tesseract OCR",
      "MongoDB GridFS storage",
      "Groq summaries, chat & quizzes",
      "Readiness probes & DB retries",
      "47 backend & 8 Playwright tests",
    ],
    icon: BookOpen,
    kind: "Full-stack AI application",
    tags: ["Artificial Intelligence", "Full-Stack", "Backend"],
    problem:
      "Students need a way to revisit key concepts across long documents and scanned pages without brittle database or UI bottlenecks.",
    solution:
      "Built document upload, PDF.js extraction and Tesseract OCR with contextual AI chat, summaries and quizzes using Groq; improved backend resilience with rate-limit-exempt health probes, readiness checks and bounded database retries.",
    work: "Reduced measured desktop login interaction latency from 256 ms to 16 ms (93.8%) in documented Chromium benchmarks by removing costly blur effects and nonessential animations; isolated React form state and validated changes with 47 backend and 8 Playwright browser tests.",
    path: "React → Node.js / Express → GridFS + PDF.js / Tesseract OCR → Groq LLM",
    challenge:
      "Scanned pages can return empty text and database cold starts can fail requests. Tesseract OCR provides fallback text extraction while readiness checks and bounded retries stabilize backend responses.",
    stack: "React.js Node.js Express.js MongoDB GridFS Groq-API PDF.js Tesseract-OCR JWT Playwright",
  },
  {
    title: "SprintHive — Agile Project Management SaaS",
    slug: "sprint-hive",
    logo: "/logos/sprinthive.svg",
    logoAlt: "SprintHive logo",
    demo: "https://sprinthive.vercel.app",
    url: github + "/SprintHive",
    features: [
      "Sprint planning & Kanban boards",
      "Backlog & issue tracking",
      "Real-time Socket.IO sync",
      "Five-role RBAC & membership",
      "Private signed attachment URLs",
      "23 backend & 9 frontend tests",
    ],
    icon: PanelsTopLeft,
    kind: "Project management",
    tags: ["SaaS", "Full-Stack", "Backend"],
    problem:
      "Teams working across projects can lose track of why issues changed, who has access, or which sprint owns them.",
    solution:
      "Developed sprint planning, backlog management, issue tracking and Kanban boards with real-time Socket.IO collaboration, REST APIs and MongoDB schemas for multi-project management.",
    work: "Implemented five-role access control, project membership checks, private signed attachment URLs and socket room authorization; validated security and application workflows with 23 backend and 9 frontend tests.",
    path: "React → Express / Socket.IO → MongoDB + Private Signed Attachments",
    challenge:
      "Multi-tenant workspaces require strict isolation. Five-role RBAC, project membership authorization, socket room checks and private signed attachment URLs protect every resource.",
    stack: "React.js Node.js Express.js MongoDB Socket.IO JWT RBAC Multi-Tenant-Architecture",
  },
];
export const skills = [
  ["Languages", CodeXml, "JavaScript TypeScript Java C SQL"],
  [
    "Frontend",
    Monitor,
    "React.js HTML5 CSS3 Bootstrap Tailwind-CSS Vite",
  ],
  [
    "Backend",
    Server,
    "Node.js Express.js NestJS REST-APIs JWT Socket.IO SSE",
  ],
  ["Databases", Database, "PostgreSQL MongoDB Redis TypeORM"],
  [
    "AI",
    BrainCircuit,
    "Generative-AI RAG Groq-API Gemini-Embeddings Prompt-Engineering PDF.js Tesseract-OCR",
  ],
  [
    "Engineering",
    Wrench,
    "RBAC Multi-Tenant-Architecture Jest Playwright Git GitHub-Actions VS-Code Cursor",
  ],
  [
    "Exposure",
    Wrench,
    "LangChain-(group-project) Make.com-(basic)",
  ],
] as const;
export const layers = {
  React: "Collect input, show loading states and render the result.",
  "REST API": "Validate the request format and expose a stable interface.",
  Access: "Verify the session and check permissions before accessing records.",
  Backend: "Apply business rules and coordinate storage and external calls.",
  PostgreSQL:
    "Persist related records and protect consistency with transactions.",
  Redis: "Cache frequently requested data using scoped keys and expiration.",
  AI: "Send relevant, authorized context to a model for a summary.",
};
export const route = (s: string) =>
  s === "Home" ? "/" : "/" + s.toLowerCase().replaceAll(" ", "-");
export const projectRoute = (i: number) =>
  "/projects" + route(projects[i].slug ?? projects[i].title);
export const jobRoute = (i: number) =>
  i ? "/experience/bluekode" : "/experience/zenvlo";
export const features = [
  [
    "AI assistant",
    "Summarize a customer’s recent activity.",
    "I connected contextual Groq responses to authorized CRM records and conversation history.",
  ],
  [
    "Support tickets",
    "Follow an issue from assignment to resolution.",
    "I added assignment, priority changes, comments and a searchable status timeline.",
  ],
  [
    "Project management",
    "Turn a deal into a delivery plan.",
    "I linked tasks and subtasks to milestones and added Kanban and list views.",
  ],
  [
    "Customer quotes",
    "Give customers an itemized proposal.",
    "I connected quote items and status history to PDF generation.",
  ],
  [
    "Reports",
    "Compare sales activity over time.",
    "I developed date filters, summary APIs and dashboard views for leads, deals and activities.",
  ],
  [
    "Sales forecasting",
    "Estimate the value of open deals.",
    "I used deal and pipeline stage probabilities to calculate weighted forecasts.",
  ],
  [
    "Advanced filters",
    "Narrow long record lists.",
    "I connected filter rules to API queries and added removable filter chips.",
  ],
  [
    "Notes",
    "Keep customer context close to the record.",
    "I built searchable, sortable notes with record-level permissions.",
  ],
  [
    "Keyboard shortcuts",
    "Reach frequent actions quickly.",
    "I added navigation and creation shortcuts that stay inactive while typing.",
  ],
];
export const flows = [
  ["Select a deal", "Create a quote", "Track status", "Report outcomes"],
  ["Import repository", "Map dependencies", "Explore graph", "Ask about code"],
  ["Upload document", "Extract text", "Generate quiz", "Review history"],
  ["Create issue", "Plan sprint", "Move card", "Inspect history"],
];
export const lessons = [
  "A permission check belongs on every path that returns customer data, including AI tools.",
  "A graph shows how files connect. Retrieved code helps explain why those connections matter.",
  "Extraction quality shapes every downstream answer. Check the input before changing the prompt.",
  "An activity log makes changes understandable even after a card leaves the backlog.",
];
