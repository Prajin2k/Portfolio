import { ExternalLink, LockKeyhole } from "lucide-react";
import { siGithub } from "simple-icons";
import { projects } from "../data/profile";

export function ProjectActions({ i }: { i: number }) {
  const p = projects[i];
  return (
    <div className="projectActions">
      {p.privateRepo ? (
        <span className="privateRepo">
          <LockKeyhole aria-hidden="true" />
          Private Repository
        </span>
      ) : (
        p.url && (
          <a
            className="btn"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"GitHub repository for " + p.title}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={siGithub.path} />
            </svg>
            GitHub
          </a>
        )
      )}
      {p.demo && (
        <a
          className="btn"
          href={p.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Live Demo for " + p.title}
        >
          Live Demo <ExternalLink aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
