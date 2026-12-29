export interface TechnicalArticle {
  slug: string;
  title: string;
  author: string;
  platform: string;
  publishedDate: string;
  publishedIso: string;
  readingTimeMinutes?: number;
  url: string;
  description: string;
  tags: readonly string[];
  coverImage?: string;
  coverImageAlt?: string;
  projectSlug?: string;
}

const rawArticles: readonly TechnicalArticle[] = [
  {
    slug: "how-i-built-sprinthive-multi-tenant-agile-saas-rbac-socketio",
    title:
      "How I Built SprintHive: A Multi-Tenant Agile SaaS with RBAC, Socket.IO and Secure Authentication",
    author: "Prajin M",
    platform: "DEV Community",
    publishedDate: "December 27, 2026",
    publishedIso: "2026-12-27",
    readingTimeMinutes: 10,
    url: "https://dev.to/prajin2k/how-i-built-sprinthive-a-multi-tenant-agile-saas-with-rbac-socketio-and-secure-authentication-48dm",
    description:
      "A technical deep dive into building a multi-tenant Agile project management platform, covering role-based access control, refresh-token rotation, concurrent request handling, Socket.IO, secure cloud storage and frontend performance optimization.",
    tags: ["React", "Node.js", "Socket.IO", "RBAC", "Security"],
    coverImage: "/images/articles/sprinthive-cover.webp",
    coverImageAlt:
      "Cover image for How I Built SprintHive: A Multi-Tenant Agile SaaS with RBAC, Socket.IO and Secure Authentication",
    projectSlug: "sprint-hive",
  },
  {
    slug: "how-i-built-nexcript-mern-ocr-llms",
    title:
      "How I Built Nexcript: An AI-Powered Research Assistant with MERN, OCR and LLMs",
    author: "Prajin M",
    platform: "DEV Community",
    publishedDate: "December 26, 2026",
    publishedIso: "2026-12-26",
    readingTimeMinutes: 6,
    url: "https://dev.to/prajin2k/how-i-built-nexcript-an-ai-powered-research-assistant-with-mern-ocr-and-llms-25jk",
    description:
      "A technical deep dive into building Nexcript using MERN, OCR and LLMs, covering document-processing pipelines, secure file storage, AI orchestration, backend reliability and V2 performance optimization.",
    tags: [
      "MERN Stack",
      "Artificial Intelligence",
      "OCR",
      "LLM",
      "Backend Engineering",
    ],
    coverImage: "/images/articles/nexcript-cover.webp",
    coverImageAlt:
      "Cover image for How I Built Nexcript: An AI-Powered Research Assistant with MERN, OCR and LLMs",
    projectSlug: "ai-research-assistant",
  },
  {
    slug: "how-i-built-repodecode-rag",
    title: "How I Built RepoDecode: An AI-Powered Codebase Assistant Using RAG",
    author: "Prajin M",
    platform: "DEV Community",
    publishedDate: "December 26, 2026",
    publishedIso: "2026-12-26",
    readingTimeMinutes: 2,
    url: "https://dev.to/prajin2k/how-i-built-repodecode-an-ai-powered-codebase-assistant-using-rag-3ej1",
    description:
      "Exploring RepoDecode's full-stack architecture, retrieval-augmented generation, AI integration, production debugging and backend reliability improvements.",
    tags: ["React", "Node.js", "MongoDB", "AI", "RAG"],
    coverImage: "/images/articles/repodecode-cover.webp",
    coverImageAlt:
      "Cover image for How I Built RepoDecode: An AI-Powered Codebase Assistant Using RAG",
    projectSlug: "ai-codebase-assistant",
  },
];

// Deterministic reverse-chronological sort (preserves array order for same-day articles)
export const articles: readonly TechnicalArticle[] = [...rawArticles].sort(
  (a, b) => b.publishedIso.localeCompare(a.publishedIso),
);

export function getArticleForProject(
  projectSlug?: string,
): TechnicalArticle | undefined {
  if (!projectSlug) return undefined;
  return articles.find((article) => article.projectSlug === projectSlug);
}
