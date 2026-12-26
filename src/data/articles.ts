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

export const articles: readonly TechnicalArticle[] = [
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

export function getArticleForProject(
  projectSlug?: string,
): TechnicalArticle | undefined {
  if (!projectSlug) return undefined;
  return articles.find((article) => article.projectSlug === projectSlug);
}
