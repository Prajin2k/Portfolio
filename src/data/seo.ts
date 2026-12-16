export const SITE_URL = "https://prajindev.vercel.app";
export const SITE_NAME = "PrajinDev — Prajin M Portfolio";
export const OG_IMAGE = SITE_URL + "/og-image.png";

export type PageMeta = {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
};

const pages: Record<string, Omit<PageMeta, "canonical">> = {
  "/": {
    title: "Prajin M | Software & AI Developer",
    description:
      "Prajin M is a Software & AI Developer and Computer Science Engineering student specializing in full-stack development, backend engineering and Generative AI. Explore his professional experience, projects and live applications.",
  },
  "/about": {
    title: "About Prajin M | Software & AI Developer",
    description:
      "Learn about Prajin M (PrajinDev), a Computer Science Engineering student at GCT Coimbatore building full-stack SaaS, backend systems and AI applications.",
  },
  "/experience": {
    title: "Experience | Prajin M — Software & AI Developer",
    description:
      "Explore Prajin M's software engineering experience, including his Software Developer Intern role at Zenvlo CRM and Web Development Intern role at BlueKode Academy.",
  },
  "/experience/zenvlo": {
    title: "Zenvlo CRM Internship | Prajin M",
    description:
      "Software Developer Intern experience at Zenvlo CRM: React, TypeScript, NestJS REST APIs, PostgreSQL, Redis, AI assistant permissions and Playwright testing.",
  },
  "/experience/bluekode": {
    title: "BlueKode Academy Internship | Prajin M",
    description:
      "Web Development Intern experience at BlueKode Academy: building Nexcript with React, Express.js, MongoDB, JWT authentication, OCR and Groq API.",
  },
  "/projects": {
    title: "Projects | Prajin M — SaaS & AI Applications",
    description:
      "Browse software and AI projects by Prajin M (PrajinDev), including Zenvlo CRM, RepoDecode AI Codebase Assistant, Nexcript AI Research Assistant and Sprint Hive.",
  },
  "/projects/ai-codebase-assistant": {
    title: "RepoDecode — AI Codebase Assistant | Prajin M",
    description:
      "RepoDecode by Prajin M: explore repositories as interactive React Flow dependency graphs and ask code-aware questions powered by LangChain, Node.js and MongoDB.",
  },
  "/projects/ai-research-assistant": {
    title: "Nexcript — AI Research Assistant | Prajin M",
    description:
      "Nexcript by Prajin M: turn PDFs and scanned documents into summaries, practice quizzes and contextual AI chat using OCR, Groq API, Express.js and MongoDB.",
  },
  "/projects/sprint-hive": {
    title: "Sprint Hive — Agile Project Management | Prajin M",
    description:
      "Sprint Hive by Prajin M: full-stack Kanban sprint planning, backlog management, issue tracking and JWT role-based access built with React, Express.js and MongoDB.",
  },
  "/projects/zenvlo-crm": {
    title: "Zenvlo CRM Case Study | Prajin M",
    description:
      "Zenvlo CRM engineering case study by Prajin M: sales forecasting, support tickets, PDF quotes, Kanban boards and permission-aware AI summaries with NestJS and PostgreSQL.",
  },
  "/skills": {
    title: "Technical Skills | Prajin M — Software & AI Developer",
    description:
      "Technical skills of Prajin M across Java, Python, TypeScript, React, Node.js, NestJS, PostgreSQL, MongoDB, Redis, LangChain, Groq API, Jest and Playwright.",
  },
  "/education": {
    title: "Education | Prajin M — GCT Coimbatore",
    description:
      "Academic background of Prajin M: B.E. Computer Science and Engineering (2023–2027) at Government College of Technology (GCT), Coimbatore.",
  },
  "/lab": {
    title: "Developer Lab | Prajin M — Architecture & Terminal",
    description:
      "Interactive Developer Lab by Prajin M featuring system architecture diagrams, a portfolio terminal and API workflow exploration.",
  },
  "/resume": {
    title: "Resume | Prajin M — Software & AI Developer",
    description:
      "Preview and download Prajin M's Software & AI Developer resume covering Zenvlo CRM, BlueKode Academy, full-stack projects and GCT Coimbatore education.",
  },
  "/contact": {
    title: "Contact Prajin M | Software & AI Developer",
    description:
      "Contact Prajin M (PrajinDev) for software development, full-stack, backend and AI engineering opportunities via Email, LinkedIn or GitHub.",
  },
};

export function getPageMeta(pathname: string): PageMeta {
  const normalized =
    pathname === "/" ? "/" : pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const match = pages[normalized];
  if (match) {
    return {
      ...match,
      canonical: SITE_URL + (normalized === "/" ? "/" : normalized),
      robots: "index, follow",
    };
  }
  return {
    title: "Page Not Found | Prajin M",
    description:
      "The requested page could not be found on Prajin M's software and AI developer portfolio.",
    canonical: SITE_URL + "/",
    robots: "noindex, nofollow",
  };
}
