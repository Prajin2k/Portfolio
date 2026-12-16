import {
  about,
  jobs,
  projects,
  skills,
  degree,
  school,
  github,
  email,
  linkedin,
} from "./profile.js";
export const contact =
  "[Email](mailto:" +
  email +
  ") · [LinkedIn](" +
  linkedin +
  ") · [GitHub](" +
  github +
  ")";
export const availabilityProfile = {
  open: true,
  roles: [
    "software development",
    "full-stack development",
    "backend development",
    "AI development",
    "internships",
    "full-time roles",
  ],
  currentRole: "Software Developer Intern at Zenvlo CRM",
  note: "Do not invent immediate joining availability, salary expectations, or notice periods.",
};
export const availability =
  "Yes, Prajin is open to relevant software development, full-stack, backend, and AI development opportunities (internships and full-time roles). He is currently gaining professional experience as a Software Developer Intern at Zenvlo CRM. Feel free to contact him to discuss suitable opportunities: [Email](mailto:" +
  email +
  ") · [LinkedIn](" +
  linkedin +
  ")";
export const certificates =
  "No verified certification list is available in this portfolio.";
export const refusal =
  "I can only discuss Prajin’s public portfolio. Try asking about his skills, projects, internships or education.";
export const introduction =
  "Prajin M is a Software & AI Developer in Tenkasi, Tamil Nadu, India. He studies Computer Science and Engineering at GCT, Coimbatore.";
export const education = school + " · " + degree + " · CGPA 7.52";
// Profile entries separate items with spaces and encode spaces inside a name with hyphens.
const list = new Intl.ListFormat("en-GB", {
  style: "long",
  type: "conjunction",
});
export function technologyList(stack: string) {
  return list.format(
    stack
      .trim()
      .split(/\s+/)
      .map((item) => item.replaceAll("-", " ")),
  );
}
const headings: Record<string, string> = {
  Languages: "Programming Languages",
  Data: "Databases and Caching",
  AI: "Artificial Intelligence",
  Tools: "Development Tools",
};
export function formatSkills(indices: number[]) {
  const selected = skills.filter((_, i) => indices.includes(i));
  const groups = selected.map(([label, , stack]) => ({
    label: headings[label] ?? label,
    stack,
  }));
  const tools = groups.find((g) => g.label === "Development Tools");
  const testing = groups.find((g) => g.label === "Testing");
  if (tools && testing) {
    testing.label = "Testing and Development Tools";
    testing.stack += " " + tools.stack;
    groups.splice(groups.indexOf(tools), 1);
  }
  return groups
    .map(
      ({ label, stack }) => "**" + label + ":** " + technologyList(stack) + ".",
    )
    .join("\n\n");
}
export const skillList =
  "Prajin has experience in full-stack software development, backend engineering and AI integration.\n\n" +
  formatSkills(skills.map((_, i) => i));
export function containsStatus(text: string) {
  return /\b(?:ai (?:service )?is (?:temporarily unavailable|unavailable|not available|not configured)|portfolio facts|using (?:a )?fallback response|here is some verified portfolio information|backend response received|llm provider initialized|groq_api_key|missing_key|invalid_key|provider_limit)\b/i.test(
    text.replace(/[*`]/g, ""),
  );
}
export const experience = jobs.map(
  (j) =>
    "**" +
    j.role +
    " at " +
    j.title +
    "** · " +
    j.time +
    " · " +
    j.place +
    "\n\n" +
    j.points.map((point) => "- " + point).join("\n"),
);
export const products = projects.map(
  (p) =>
    "**" +
    p.title +
    "** — " +
    p.solution +
    "\n\n" +
    p.work.replace(/^I /, "Prajin ") +
    "\n\n" +
    p.path +
    "\n\n" +
    (p.privateRepo
      ? "Private company repository."
      : "[GitHub](" + p.url + ")") +
    (p.demo ? " · [Live demo](" + p.demo + ")" : ""),
);
export const facts = {
  introduction,
  about,
  education,
  certificates,
  availability,
  skills: skillList,
  experience,
  projects: products,
  details: projects.map(({ title, features, problem, challenge, stack }) => ({
    title,
    features,
    problem,
    challenge,
    stack,
  })),
  contact,
};
export const safeLinks = new Set([
  github,
  linkedin,
  "mailto:" + email,
  ...projects.flatMap((p) => [p.url, p.demo]).filter(Boolean),
]);
