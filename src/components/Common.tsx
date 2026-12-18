import { ProjectActions } from "./ProjectActions";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, projectRoute, github, linkedin } from "../data/profile";
export function Social() {
  return (
    <div className="social flex gap-5">
      <a href={github} target="_blank" rel="noopener noreferrer">
        GitHub <ArrowUpRight />
      </a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn <ArrowUpRight />
      </a>
    </div>
  );
}
export function Next({ to, children }: { to: string; children: string }) {
  return (
    <Link className="next" to={to}>
      {children} <ArrowRight />
    </Link>
  );
}
export function Title({
  tag,
  title,
  desc,
  logo,
  logoAlt,
  zenvlo,
}: {
  tag: string;
  title: string;
  desc?: string;
  logo?: string;
  logoAlt?: string;
  zenvlo?: boolean;
}) {
  return (
    <div className="title">
      <small>{tag}</small>
      {logo ? (
        <div className="titleRow">
          <img
            className={"titleLogo" + (zenvlo ? " zenvloLogo" : "")}
            src={logo}
            alt={logoAlt ?? title + " logo"}
            width={zenvlo ? 56 : 40}
            height={zenvlo ? 34 : 40}
          />
          <h1>
            {title}
            <b>.</b>
          </h1>
        </div>
      ) : (
        <h1>
          {title}
          <b>.</b>
        </h1>
      )}
      {desc && <p>{desc}</p>}
    </div>
  );
}
export function Tags({ stack }: { stack: string }) {
  return (
    <div className="tags">
      {stack.split(" ").map((t) => (
        <span
          key={t}
          style={{ animationDelay: stack.split(" ").indexOf(t) * 70 + "ms" }}
        >
          {t.replaceAll("-", " ")}
        </span>
      ))}
    </div>
  );
}
export function Card({ i }: { i: number }) {
  const p = projects[i],
    navigate = useNavigate();
  return (
    <article
      className={"card project p" + i}
      onClick={(e) => {
        if (
          !(e.target as Element).closest("a,button") &&
          !window.getSelection()?.toString()
        )
          navigate(projectRoute(i));
      }}
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          navigator.hardwareConcurrency <= 2 ||
          matchMedia("(hover:none), (pointer:coarse)").matches ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const el = e.currentTarget,
          box = el.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width,
          y = (e.clientY - box.top) / box.height;
        el.style.setProperty("--mx", x * 100 + "%");
        el.style.setProperty("--my", y * 100 + "%");
        el.style.transform =
          "perspective(1100px) rotateX(" +
          (0.5 - y) * 3 +
          "deg) rotateY(" +
          (x - 0.5) * 3 +
          "deg) translateY(-3px)";
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      <div className="art">
        <img
          className={"projectLogo" + (i === 0 ? " zenvloLogo" : "")}
          src={p.logo}
          alt={p.logoAlt}
          width={i === 0 ? 98 : 74}
          height={i === 0 ? 60 : 74}
        />
        <ArrowUpRight />
      </div>
      <small>
        {i === 0
          ? p.kind
          : (i === 2 ? "Internship" : "Personal") + " / " + p.kind}
      </small>
      <h2>
        <Link className="caseLink" to={projectRoute(i)}>
          {p.title}
        </Link>
      </h2>
      <p>{p.solution}</p>
      <Tags stack={p.stack} />
      <div className="cardFoot">
        <span className="next" aria-hidden="true">
          View case study <ArrowRight />
        </span>
        <ProjectActions i={i} />
      </div>
    </article>
  );
}
