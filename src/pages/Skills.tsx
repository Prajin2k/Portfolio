import { useSearchParams } from "react-router-dom";
import {
  skills,
  projects,
  projectRoute,
  jobs,
  jobRoute,
} from "../data/profile";
import { Title, Next } from "../components/Common";
import {
  siReact,
  siTypescript,
  siNestjs,
  siRedis,
  siPostgresql,
  siMongodb,
  siPython,
  siNodedotjs,
  siJavascript,
  siGit,
  siExpress,
} from "simple-icons";
const icons: Record<string, { path: string }> = {
  TypeScript: siTypescript,
  "React.js": siReact,
  NestJS: siNestjs,
  Redis: siRedis,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Python: siPython,
  "Node.js": siNodedotjs,
  JavaScript: siJavascript,
  Git: siGit,
  "Express.js": siExpress,
};
const usage: Record<string, number[]> = {
  "React.js": [0, 1, 2, 3],
  TypeScript: [0],
  SQL: [0],
  "Tailwind-CSS": [0],
  Jest: [0],
  Playwright: [0, 2],
  Git: [0, 1, 2, 3],
  "GitHub-Actions": [1],
  "REST-APIs": [0, 1, 2, 3],
  JWT: [0, 1, 2, 3],
  "Groq-API": [0, 1, 2],
  "Generative-AI": [0, 1, 2],
  "Prompt-Engineering": [0, 1, 2],
  JavaScript: [0, 1, 2, 3],
  "Node.js": [0, 1, 2, 3],
  "Express.js": [1, 2, 3],
  MongoDB: [1, 2, 3],
};
const purpose = [
  "writing application logic",
  "building browser interfaces",
  "handling requests, real-time events and authorization",
  "storing, caching and modeling application data",
  "working with document processing, retrieval and model context",
  "enforcing access control, testing and CI workflows",
  "exploring workflow automation and group-project tooling",
];
export default function Skills() {
  const [params, set] = useSearchParams(),
    category = params.get("group") || "All";
  const all = skills.flatMap(([group, Icon, list], g) =>
    list.split(" ").map((name) => ({ group, Icon, name, g })),
  );
  const visible = all.filter((s) => category === "All" || category === s.group);
  const selected =
      visible.find((s) => s.name === params.get("skill")) ||
      visible[0] ||
      all[0],
    { name, g } = selected;
  const ids =
    usage[name] ||
    projects.flatMap((p, i) => (p.stack.split(" ").includes(name) ? [i] : []));
  return (
    <>
      <Title tag="Technical toolkit" title="Skills" />
      <div className="options">
        {["All", ...skills.map((s) => s[0])].map((group) => (
          <button
            key={group}
            aria-pressed={group === category}
            onClick={() => set({ group })}
          >
            {group}
          </button>
        ))}
      </div>
      <div className="split skills">
        <div className="options" key={category}>
          {visible.map(({ name: n, Icon, g: groupIndex }) => (
            <button
              key={n}
              title={n.replaceAll("-", " ") + " · " + purpose[groupIndex]}
              aria-pressed={n === name}
              onClick={() =>
                set({ group: category, skill: n }, { preventScrollReset: true })
              }
            >
              {icons[n] ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={icons[n].path} />
                </svg>
              ) : (
                <Icon />
              )}
              {n.replaceAll("-", " ")}
            </button>
          ))}
        </div>
        <aside key={name} className="card" aria-live="polite">
          <small>{selected.group}</small>
          <h2>{name.replaceAll("-", " ")}</h2>
          <p>Part of my toolkit for {purpose[g]}.</p>
          {ids.length ? (
            <>
              {ids.map((i) => (
                <div key={i}>
                  <Next to={projectRoute(i)}>{projects[i].title}</Next>
                  {(i === 0 || i === 2) && (
                    <div>
                      <Next to={jobRoute(i)}>
                        {jobs[i ? 1 : 0].title + " internship"}
                      </Next>
                    </div>
                  )}
                </div>
              ))}
              <h3>Used together</h3>
              <div className="options">
                {all
                  .filter(
                    (a) =>
                      a.name !== name &&
                      projects[ids[0]].stack.split(" ").includes(a.name),
                  )
                  .map((a) => (
                    <button key={a.name} onClick={() => set({ skill: a.name })}>
                      {name} → {a.name}
                    </button>
                  ))}
              </div>
            </>
          ) : (
            <>
              <p>General skill · no specific project attribution.</p>
              <Next to="/projects">Explore all projects</Next>
              <Next to="/experience">Browse experience</Next>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
