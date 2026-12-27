import { motion, animate, useInView, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";
import { school, degree, certifications } from "../data/profile";
import { Title, Next } from "../components/Common";
function Grade() {
  const ref = useRef(null),
    entered = useInView(ref, { once: true }),
    reduce = useReducedMotion(),
    [value, set] = useState(7.52);
  useEffect(() => {
    if (entered && !reduce) {
      const animation = animate(0, 7.52, { duration: 0.58, onUpdate: set });
      return () => animation.stop();
    }
  }, [entered, reduce]);
  return (
    <motion.strong ref={ref} className="grade">
      <span className="sr-only">CGPA 7.52</span>
      <span aria-hidden="true">CGPA {reduce ? "7.52" : value.toFixed(2)}</span>
    </motion.strong>
  );
}
export default function Education() {
  return (
    <>
      <Title title="Education" tag="Academic profile" />
      <section className="card school">
        <GraduationCap size={54} />
        <h2>{school}</h2>
        <p>{degree}</p>
        <Grade />
      </section>
      <div className="timeline academic">
        <article>
          <h2>Academic interests</h2>
          <p>
            Relational databases, software architecture and retrieval-augmented
            generation. I’m especially interested in how applications select
            useful context for language models.
          </p>
          <Next to="/lab">Try the developer lab</Next>
        </article>
        <article>
          <h2>Certifications</h2>
          <ul>
            {certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
          <Next to="/skills">Explore technical skills</Next>
        </article>
        <article>
          <h2>Learning through development</h2>
          <p>
            Building MERN applications led me to document retrieval and
            repository analysis. My CRM internship extended that work to
            multi-tenant services and automated browser testing.
          </p>
          <Next to="/experience">See internships</Next>
        </article>
      </div>
    </>
  );
}
