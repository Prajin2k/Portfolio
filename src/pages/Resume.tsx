import { lazy, Suspense } from "react";
import { BriefcaseBusiness, CodeXml, GraduationCap } from "lucide-react";
import {
  PdfActions,
  PdfFailure,
  LoadingSheet,
} from "../components/ResumeActions";
import "../styles/resume.css";

const Reader = lazy(() =>
  import("../components/ResumeReader").catch(() => ({ default: PdfFailure })),
);
const overview = [
  [BriefcaseBusiness, "Professional Experience", "Software Development"],
  [CodeXml, "Technical Expertise", "Full-Stack & AI Development"],
  [GraduationCap, "Education", "B.E. Computer Science and Engineering"],
] as const;
export default function Resume() {
  return (
    <div className="cvProfile">
      <div className="cvIntro">
        <small>PROFESSIONAL PROFILE</small>
        <h1>
          My Resume<b>.</b>
        </h1>
        <p>
          Prajin M — Software &amp; AI Developer. Explore my software
          engineering experience, technical expertise, projects and academic
          journey.
        </p>
        <PdfActions />
      </div>
      <dl className="cvOverview">
        {overview.map(([Icon, label, value]) => (
          <div key={label}>
            <dt>
              <Icon aria-hidden />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="cvPreview">
        <Suspense fallback={<LoadingSheet />}>
          <Reader />
        </Suspense>
      </div>
    </div>
  );
}
