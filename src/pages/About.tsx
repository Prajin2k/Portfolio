import { about } from "../data/profile";
import { Next, Title } from "../components/Common";
export default function About() {
  return (
    <>
      <Title tag="About me" title="From interfaces to infrastructure" />
      <div className="split">
        <aside>
          <img
            className="aboutPortrait"
            src="/images/prajin-m-software-developer.webp"
            alt="Prajin M — Software and AI Developer"
            width={220}
            height={220}
            decoding="async"
          />
          <blockquote>
            “I start with what the user needs to do, then follow the data from
            the interface to the database and back.”
          </blockquote>
          <p>
            I am Prajin M, a Computer Science and Engineering student at
            Government College of Technology (GCT), Coimbatore. When a flow
            breaks, I reproduce it, isolate the failing request and test the fix
            at the boundary where it failed.
          </p>
          <Next to="/skills">Explore my skills</Next>
        </aside>
        <div className="timeline">
          {about.map(([title, text], i) => (
            <article key={title}>
              <small>
                {["2023 · GCT", "Nov 2026 · Zenvlo", "Focus", "Direction"][i]}
              </small>
              <h2>{title}</h2>
              <p>{text}</p>
              {i === 0 && (
                <p>
                  In April 2026, I took that MERN foundation to BlueKode and
                  built a document assistant. At Zenvlo I moved into TypeScript,
                  NestJS and relational data.
                </p>
              )}
              <Next
                to={["/education", "/experience", "/projects", "/contact"][i]}
              >
                {["Education", "Experience", "Projects", "Get in touch"][i]}
              </Next>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
