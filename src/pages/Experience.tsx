import { jobs, jobRoute } from "../data/profile";
import { Title, Tags } from "../components/Common";
import { Link } from "react-router-dom";
export default function Experience() {
  return (
    <>
      <Title
        tag="Professional experience"
        title="Where I’ve worked"
        desc="Software Developer Intern at Zenvlo CRM and Web Development Intern at BlueKode Academy."
      />
      <div className="timeline">
        {jobs.map((j, i) => (
          <article key={j.title}>
            <Link className="card job" to={jobRoute(i)}>
              <div>
                <small>{j.time}</small>
                {i === 0 ? (
                  <div className="expHead">
                    <img
                      className="expLogo zenvloLogo"
                      src="/logos/zenvlo.svg"
                      alt="Zenvlo CRM logo"
                      width={34}
                      height={21}
                    />
                    <h2>{j.title} ↗</h2>
                  </div>
                ) : (
                  <h2>{j.title} ↗</h2>
                )}
                <p>{j.place}</p>
              </div>
              <div>
                <h3>{j.role}</h3>
                <p>
                  {i ? "Full-stack development with generative AI. " : ""}
                  {j.points[0]}
                </p>
                <Tags stack={j.stack} />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
