import { Link } from "react-router-dom";
import { jobs, projects, projectRoute } from "../data/profile";
import { Title, Next, Tags } from "../components/Common";
export default function BlueKode() {
  const j = jobs[1];
  return (
    <>
      <Title
        tag={j.time + " / " + j.place}
        title={j.title}
        desc={j.role + " · Full-stack development with generative AI"}
      />
      <div className="split">
        <aside className="card">
          <small>Internship project</small>
          <h2>
            <Link to={projectRoute(2)}>{projects[2].title}</Link>
          </h2>
          <Tags stack={j.stack} />
          <Next to={projectRoute(2)}>Read case study</Next>
        </aside>
        <div>
          {j.points.map((p, i) => (
            <article key={p}>
              <h2>
                {
                  [
                    "MERN training",
                    "API and data design",
                    "Document intelligence",
                  ][i]
                }
              </h2>
              <p>{p}</p>
            </article>
          ))}
          <Next to="/skills?skill=OCR">Explore OCR</Next>
        </div>
      </div>
    </>
  );
}
