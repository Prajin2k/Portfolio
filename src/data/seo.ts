export const SITE_URL = "https://prajindev.vercel.app";
export const SITE_NAME = "Prajin M";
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
    title: "About Prajin M | Software & AI Developer — GCT Coimbatore",
    description:
      "About Prajin M (Prajin2k), a Computer Science Engineering student at Government College of Technology (GCT), Coimbatore, building full-stack SaaS and AI applications.",
  },
  "/experience": {
    title: "Experience | Prajin M — Software Developer Intern at Zenvlo CRM",
    description:
      "Professional software engineering experience of Prajin M, including Software Developer Intern at Zenvlo CRM and Web Development Intern at BlueKode Academy.",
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
    title: "Projects by Prajin M | AI, Full-Stack & Software Developer",
    description:
      "Explore software, full-stack and AI developer projects by Prajin M (Prajin2k), including RepoDecode AI Codebase Assistant, Nexcript AI Research Assistant, Zenvlo CRM and Sprint Hive.",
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
    title: "Prajin M Resume | Software Engineer & AI Developer",
    description:
      "View and download the Prajin M Resume — Software Engineer & AI Developer with experience at Zenvlo CRM, BlueKode Academy and GCT Coimbatore.",
  },
  "/contact": {
    title: "Contact Prajin M (Prajin2k) | Prajin Portfolio",
    description:
      "Connect with Prajin M (Prajin2k) via Prajin's portfolio for software engineering, full-stack, backend and AI development opportunities.",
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
