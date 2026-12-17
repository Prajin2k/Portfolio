import { useSearchParams } from "react-router-dom";
import { projects } from "../data/profile";
import { CardSequence } from "../components/CardSequence";
import { Title } from "../components/Common";
export default function Projects() {
  const [params, set] = useSearchParams(),
    q = params.get("q") || "",
    tag = params.get("category") || "All Projects",
    tech = params.get("tech") || "";
  function change(key: string, v: string) {
    const p = new URLSearchParams(params);
    p.set(key, v);
    set(p, { replace: true });
  }
  const ids = [1, 2, 0, 3].filter((i) => {
    const p = projects[i];
    return (
      (tag === "All Projects" || p.tags.includes(tag)) &&
      (!tech || p.stack.split(" ").includes(tech)) &&
      [p.title, p.kind, p.solution, p.stack, p.work]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase())
    );
  });
  return (
    <>
      <Title
        tag="Selected work"
        title="Projects"
        desc="Full-stack, backend and AI applications built by Prajin M."
      />
      <div className="search">
        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects…"
          value={q}
          onChange={(e) => change("q", e.target.value)}
        />
        <select
          aria-label="Technology"
          value={tech}
          onChange={(e) => change("tech", e.target.value)}
        >
          <option value="">All technologies</option>
          {Array.from(new Set(projects.flatMap((p) => p.stack.split(" "))))
            .sort()
            .map((t) => (
              <option key={t}>{t}</option>
            ))}
        </select>
      </div>
      <div className="options">
        {[
          "All Projects",
          "Full-Stack",
          "Artificial Intelligence",
          "Backend",
          "SaaS",
          "Developer Tools",
        ].map((t) => (
          <button
            key={t}
            aria-pressed={tag === t}
            onClick={() => change("category", t)}
          >
            {t}
          </button>
        ))}
      </div>
      <CardSequence key={ids.join("-")} ids={ids} />
      {!ids.length && (
        <button className="btn" onClick={() => set({})}>
          No matches · Clear filters
        </button>
      )}
    </>
  );
}
