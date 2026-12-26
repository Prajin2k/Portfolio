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
  linkedin = "https://www.linkedin.com/in/prajin2k/";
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
    points: [
      "Connected React and TypeScript views to NestJS REST APIs, PostgreSQL migrations and Redis-backed services.",
      "Contributed to the CRM assistant, support tickets, Kanban tasks, milestones, PDF quotes, reports and sales forecasting.",
      "Added notes, advanced filters and keyboard shortcuts. Fixed validation bugs and tested access rules and workflows with Jest and Playwright.",
    ],
    stack:
      "React TypeScript NestJS PostgreSQL TypeORM Redis Tailwind Jest Playwright Git",
  },
  {
    title: "BlueKode Academy",
    role: "Web Development Intern",
    time: "Apr – May 2026",
    place: "Coimbatore",
    points: [
      "Built Nexcript, a responsive AI research assistant, during full-stack development and generative AI training.",
      "Connected React to Express REST APIs and MongoDB, using JWT authentication to keep document histories tied to each user.",
      "Combined PDF extraction and OCR with document retrieval for summaries, quizzes and contextual chat. Tested asynchronous processing and handled API errors.",
    ],
    stack: "React Node.js Express.js MongoDB JWT OCR Groq Git",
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
    title: "RepoDecode — AI Codebase Assistant",
    slug: "ai-codebase-assistant",
    logo: "/logos/repodecode.svg",
    logoAlt: "RepoDecode logo",
    demo: "https://repodecode.vercel.app",
    features: [
      "Repository ingestion",
      "Dependency maps",
      "Interactive workflows",
      "Code-aware chat",
    ],
    icon: Workflow,
    kind: "AI developer tools",
    tags: ["Developer Tools", "Artificial Intelligence", "Full-Stack"],
    problem:
      "Reading a directory tree alone makes it hard to follow a request across an unfamiliar repository.",
    solution:
      "Explore a repository as an interactive workflow and ask questions about the code behind it.",
    work: "I built GitHub, ZIP, and folder repository ingestion, dependency mapping, React Flow diagrams, and semantic RAG chat.",
    path: "React Flow → Node.js / Express → MongoDB Atlas + Gemini Embeddings → Groq LLM",
    challenge:
      "A whole repository can exceed the model context window. Semantic RAG retrieval brings relevant code into each question.",
    stack: "React Node.js Express.js MongoDB React-Flow Gemini Groq",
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
      "Document uploads",
      "OCR",
      "Summaries",
      "Practice quizzes",
      "Flashcards",
      "Document chat",
    ],
    icon: BookOpen,
    kind: "Full-stack AI application",
    tags: ["Artificial Intelligence", "Full-Stack", "Backend"],
    problem:
      "Students need a way to revisit key concepts across long documents and scanned pages.",
    solution:
      "Turn uploaded documents into summaries, flashcards, practice quizzes and searchable conversations.",
    work: "I built magic-byte validated GridFS uploads, PDF.js extraction, Tesseract OCR, flashcards, MCQ quizzes, and document chat.",
    path: "React → Node.js / Express 5 → GridFS + PDF.js / OCR → Groq LLM",
    challenge:
      "Scanned pages can return empty text. OCR provides text for retrieval when direct extraction falls short.",
    stack: "React Node.js Express.js MongoDB GridFS Groq OCR JWT",
  },
  {
    title: "SprintHive",
    slug: "sprint-hive",
    logo: "/logos/sprinthive.svg",
    logoAlt: "SprintHive logo",
    demo: "https://sprinthive.vercel.app",
    url: github + "/SprintHive",
    features: [
      "Multi-org workspaces",
      "Sprint planning & Kanban",
      "Bug tracking & labels",
      "Real-time Socket.io",
      "Role-based access",
      "Analytics & PDF reports",
    ],
    icon: PanelsTopLeft,
    kind: "Project management",
    tags: ["SaaS", "Full-Stack", "Backend"],
    problem:
      "Teams working across projects can lose track of why issues changed, who has access, or which sprint owns them.",
    solution:
      "Plan. Collaborate. Deliver. Organize backlogs, sprints, bugs, and real-time Kanban boards in a multi-tenant workspace.",
    work: "I engineered the Express REST APIs, MongoDB schemas, 5-role RBAC, Socket.io real-time sync, Brevo HTTPS email, and private Cloudinary attachments.",
    path: "React + Redux → Express / Socket.io → MongoDB + Cloudinary",
    challenge:
      "Multi-tenant workspaces require strict isolation. Short-lived JWTs, refresh rotation, IDOR guards, Socket.io room checks, and expiring signed URLs protect every resource.",
    stack: "React Redux Node.js Express.js MongoDB Socket.io Cloudinary JWT",
  },
];
export const skills = [
  ["Languages", CodeXml, "Java Python JavaScript TypeScript SQL C"],
  [
    "Frontend",
    Monitor,
    "React.js HTML5 CSS3 Bootstrap Tailwind-CSS Vite React-Router",
  ],
  [
    "Backend",
    Server,
    "Node.js Express.js NestJS REST-APIs JWT-Authentication TypeORM",
  ],
  ["Data", Database, "MongoDB PostgreSQL Redis"],
  [
    "AI",
    BrainCircuit,
    "LLM-API-integration Generative-AI RAG-fundamentals Prompt-engineering OCR Groq-API LangChain",
  ],
  ["Testing", Wrench, "Jest Playwright"],
  ["Tools", Wrench, "Git GitHub VS-Code Postman npm"],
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
