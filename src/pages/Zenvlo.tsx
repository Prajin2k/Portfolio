import { useState } from "react";
import { jobs, features, projectRoute } from "../data/profile";
import { Title, Next, Tags } from "../components/Common";
export default function Zenvlo() {
  const [f, set] = useState(0),
    j = jobs[0];
  return (
    <>
      <Title
        tag={j.time + " / " + j.place}
        title={j.title}
        logo="/logos/zenvlo.svg"
        logoAlt="Zenvlo CRM logo"
        zenvlo
        desc={
          j.role +
          " · I contribute to a multi-tenant SaaS product that brings sales, customer support and project delivery together."
        }
      />
      <Tags stack={j.stack} />
      <h2 className="mt-12">Feature explorer</h2>
      <div className="split mt-5">
        <div className="options">
          {features.map(([name], i) => (
            <button key={name} aria-pressed={i === f} onClick={() => set(i)}>
              {name}
            </button>
          ))}
        </div>
        <div key={f} className="card switch" aria-live="polite">
          <small>Contribution 0{f + 1} / 09</small>
          <h2>{features[f][0]}</h2>
          <p>{features[f][1]}</p>
          <h3>Implementation</h3>
          <p>{features[f][2]}</p>
        </div>
      </div>
      <div className="grid2">
        <article>
          <h2>Development workflow</h2>
          <p>
            {j.points[0]} I work on Git feature branches and check changes with
            builds, Jest service tests and Playwright browser workflows.
          </p>
        </article>
        <article>
          <h2>What I learned</h2>
          <p>
            Checking a role alone can leave records visible to the wrong person.
            I learned to check tenant boundaries and record ownership as well,
            including in AI responses.
          </p>
        </article>
      </div>
      <div className="buttons">
        <a
          className="btn"
          href={j.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Zenvlo Website ↗
        </a>
        <Next to="/skills?skill=NestJS">Backend skills</Next>
        <Next to={projectRoute(3)}>SprintHive</Next>
        <Next to="/experience/bluekode">BlueKode</Next>
      </div>
    </>
  );
}
