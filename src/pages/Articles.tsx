import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { articles } from "../data/articles";
import { SITE_URL } from "../data/seo";
import { Title, Tags, Next } from "../components/Common";

const articlesStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/articles#collection`,
  url: `${SITE_URL}/articles`,
  name: "Technical Articles | Prajin M",
  description:
    "Technical articles by Prajin M on software engineering, backend development, AI integration, RAG architectures, and production debugging.",
  author: {
    "@id": `${SITE_URL}/#person`,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: articles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TechArticle",
        headline: article.title,
        description: article.description,
        url: article.url,
        datePublished: article.publishedIso,
        author: {
          "@type": "Person",
          name: article.author,
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Organization",
          name: article.platform,
        },
        keywords: article.tags.join(", "),
      },
    })),
  },
};

export default function Articles() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articlesStructuredData),
        }}
      />

      <Title
        tag="Writing"
        title="Technical Articles"
        desc="Sharing my experiences in software engineering, backend development, AI integration and production debugging."
      />

      <section aria-label="Published technical articles" className="articlesList">
        {articles.map((article) => (
          <article key={article.slug} className="card articleCard">
            {article.coverImage && (
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="articleCoverLink"
                aria-label={`Read "${article.title}" on ${article.platform} (opens in new tab)`}
              >
                <img
                  src={article.coverImage}
                  alt={article.coverImageAlt || article.title}
                  width={1000}
                  height={420}
                  loading="eager"
                  decoding="async"
                  className="articleCover"
                />
              </a>
            )}

            <div className="articleMeta">
              <span className="badge">
                <BookOpen size={14} /> {article.platform}
              </span>
              <time dateTime={article.publishedIso}>{article.publishedDate}</time>
              <span>By {article.author}</span>
              {article.readingTimeMinutes && (
                <span>{article.readingTimeMinutes} min read</span>
              )}
            </div>

            <h2 className="articleTitle">{article.title}</h2>
            <p className="articleDesc">{article.description}</p>

            <Tags stack={article.tags.join(" ")} />

            <div className="buttons articleActions">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
                aria-label={`Read Article: ${article.title} on ${article.platform} (opens in new tab)`}
              >
                Read Article <ArrowUpRight />
              </a>
              {article.projectSlug && (
                <Link className="btn" to={`/projects/${article.projectSlug}`}>
                  View Project
                </Link>
              )}
            </div>
          </article>
        ))}
      </section>

      <div className="buttons">
        <Next to="/projects">View Projects</Next>
        <Next to="/experience">View Experience</Next>
        <Next to="/contact">Contact</Next>
      </div>
    </>
  );
}
