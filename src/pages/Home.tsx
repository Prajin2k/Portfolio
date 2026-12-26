import { useContext } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  ChevronDown,
  CircuitBoard,
} from "lucide-react";
import { roles } from "../data/profile";
import { articles } from "../data/articles";
import { Commands } from "../context/actions";
import { ConsoleBox } from "../components/Console";
import { Terrain } from "../components/Terrain";
import { Typewriter } from "../components/Typewriter";
import { CardSequence } from "../components/CardSequence";
import { Social, Next } from "../components/Common";
export default function Home() {
  const reduce = useReducedMotion(),
    { actions } = useContext(Commands);
  return (
    <>
      <section
        className="hero"
        onPointerMove={(e) => {
          if (!reduce && e.pointerType === "mouse") {
            e.currentTarget.style.setProperty("--x", e.clientX + "px");
            e.currentTarget.style.setProperty(
              "--y",
              e.clientY - e.currentTarget.getBoundingClientRect().top + "px",
            );
          }
        }}
      >
        <Terrain />
        <div className="wrap heroBody">
          <div className="intro">
            <div className="badge">
              <CircuitBoard size={18} /> Software &amp; AI Developer
            </div>
            <h1>
              <span>Hi, I'm</span> <b>Prajin M.</b>
            </h1>
            <Typewriter titles={roles} />
            <p>
              I build scalable full-stack software, intelligent AI-powered
              applications, and reliable backend systems that transform ideas
              into real-world solutions.
            </p>
            <div className="buttons">
              <Link
                className="btn primary"
                to="/projects"
                onPointerMove={(e) => {
                  if (!reduce && e.pointerType === "mouse") {
                    const b = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.transform =
                      "translate(" +
                      (e.clientX - b.left - b.width / 2) * 0.06 +
                      "px, -2px)";
                  }
                }}
                onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
              >
                View Projects <ArrowRight />
              </Link>
              <Link className="btn" to="/about">
                Explore My Journey <ArrowUpRight />
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Social />
              <Link className="contactLink" to="/contact">
                <Mail />
                Contact
              </Link>
            </div>
          </div>
          <ConsoleBox actions={actions} />
        </div>
        <button
          className="scroll"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("selected")?.scrollIntoView();
          }}
        >
          <ChevronDown /> Selected work
        </button>
      </section>
      <section id="selected" className="wrap page">
        <small>Selected work</small>
        <h2 className="headline">
          Building Software. Engineering Intelligence.
        </h2>
        <p>
          React, TypeScript, Node.js and PostgreSQL across product and AI
          development.
        </p>
        <CardSequence ids={[1, 0]} />
        <div className="homeArticlesPreview">
          <div className="homeArticlesHeader">
            <div>
              <small>Technical writing</small>
              <h2>Latest Articles</h2>
            </div>
            <Link className="btn" to="/articles">
              View All Articles <ArrowRight />
            </Link>
          </div>
          <div className="articlesList">
            {articles.slice(0, 2).map((article) => (
              <article key={article.slug} className="card articlePreviewCard">
                <div className="articleMeta">
                  <span className="articlePlatform">{article.platform}</span>
                  <time dateTime={article.publishedIso}>
                    {article.publishedDate}
                  </time>
                  <span>By {article.author}</span>
                </div>
                <h3 className="articlePreviewTitle">{article.title}</h3>
                <p className="articleDesc">{article.description}</p>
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
                    <Link
                      className="btn"
                      to={`/projects/${article.projectSlug}`}
                    >
                      View Project
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="buttons">
          <Next to="/experience">View Experience</Next>
          <Next to="/skills">Technical skills</Next>
          <Next to="/resume">Resume</Next>
        </div>
      </section>
    </>
  );
}
