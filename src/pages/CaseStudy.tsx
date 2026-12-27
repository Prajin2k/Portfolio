import { Showcase } from "../components/Showcase";
import { Architecture } from "../components/Architecture";
import "../styles/showcase.css";
import { ProjectActions } from "../components/ProjectActions";
import { Link, useParams } from "react-router-dom";
import {
  projects,
  flows,
  lessons,
  projectRoute,
  jobRoute,
} from "../data/profile";
import { Title, Next, Tags } from "../components/Common";
import { getArticleForProject } from "../data/articles";
import { ArrowUpRight } from "lucide-react";
import NotFound from "./NotFound";
export default function CaseStudy() {
  const { slug } = useParams(),
    i = projects.findIndex(
      (_, index) => projectRoute(index) === "/projects/" + slug,
    );
  if (i < 0) return <NotFound />;
  const p = projects[i],
    article = getArticleForProject(p.slug),
    prev = (i + projects.length - 1) % projects.length,
    next = (i + 1) % projects.length;
  return (
    <>
      <Title
        tag={p.kind}
        title={p.title}
        desc={p.solution}
        logo={p.logo}
        logoAlt={p.logoAlt}
        zenvlo={i === 0}
      />
      <Tags stack={p.stack} />
      <div className="buttons detailActions">
        <ProjectActions i={i} />
        {article && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            aria-label={`Read Technical Article: ${article.title} on ${article.platform} (opens in new tab)`}
          >
            Read Technical Article <ArrowUpRight />
          </a>
        )}
        <Link className="btn" to="/projects">
          ← Back to Projects
        </Link>
      </div>
      <div className="grid2">
        <article>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </article>
        <article>
          <h2>My contribution</h2>
          <p>{p.work}</p>
        </article>
      </div>
      <Showcase i={i} />
      <section className="card caseArchitecture">
        <h2>Key features</h2>
        <ul className="featureList">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <small>Architecture overview</small>
        <h2>{p.path}</h2>
        <Architecture i={i} />
        <p>Application workflow</p>
        <div className="options workflow">
          {flows[i].map((step, k) => (
            <Link
              key={step}
              className="btn"
              to={
                "/lab?layer=" +
                [
                  ["React", "REST API", "Backend", "PostgreSQL"],
                  ["REST API", "Backend", "React", "AI"],
                  ["REST API", "Backend", "AI", "React"],
                  ["REST API", "Backend", "React", "Backend"],
                ][i][k]
              }
            >
              0{k + 1} · {step}
            </Link>
          ))}
        </div>
        <p>Choose a step to explore a representative system in the lab.</p>
      </section>
      <div className="grid2">
        <article>
          <h2>Implementation challenge</h2>
          <p>{p.challenge}</p>
        </article>
        <article>
          <h2>Lesson learned</h2>
          <p>{lessons[i]}</p>
        </article>
      </div>
      <div className="buttons">
        {(i === 0 || i === 2) && (
          <Next to={jobRoute(i)}>Internship details</Next>
        )}
        <Next
          to={
            "/skills?skill=" +
            ["NestJS", "Gemini-Embeddings", "Tesseract-OCR", "MongoDB"][i]
          }
        >
          Related skills
        </Next>
        <Next to="/contact">Contact</Next>
      </div>
      <h2>Related projects</h2>
      <div className="buttons">
        <Link state={{ step: -1 }} to={projectRoute(prev)}>
          ← Previous project · {projects[prev].title}
        </Link>
        <Link state={{ step: 1 }} to={projectRoute(next)}>
          Next project · {projects[next].title} →
        </Link>
      </div>
    </>
  );
}
