import { about, projects, jobs, github, linkedin, email } from "./profile.js";
import {
  introduction,
  education,
  availability,
  certificates,
  contact,
  refusal,
  experience,
  skillList,
  formatSkills,
  technologyList,
  products,
} from "./knowledge.js";

const names = projects.map((p) => p.title.split(" —")[0]);
const bio = [
  introduction,
  "He builds full-stack applications with a focus on backend architecture and AI. His experience includes " +
    jobs.map((j) => j.role + " at " + j.title).join(" and ") +
    ".",
  names[1] +
    " helps developers explore codebases. " +
    names[2] +
    " turns study documents into summaries, quizzes and chat.",
].join("\n\n");
const summary = (ids: number[]) =>
  ids.map((i) => "**" + names[i] + "** — " + projects[i].solution).join("\n\n");
const strengths =
  "Prajin has experience connecting user interfaces, APIs and data storage. At " +
  jobs[0].title +
  " he worked on " +
  projects[0].features.slice(1, 4).join(", ").toLowerCase() +
  " and tested permissions with Jest and Playwright. " +
  names[1] +
  " demonstrates retrieval over code, while " +
  names[2] +
  " applies OCR and retrieval to documents.";
const aiStrengths =
  "Prajin is well-suited for AI engineering and full-stack AI roles. At " +
  jobs[0].title +
  ", he contributed to a Groq-powered CRM assistant that respects tenant boundaries and record-level permissions. His projects include **" +
  names[1] +
  "** (Node.js RAG pipeline with Gemini embeddings and Groq) and **" +
  names[2] +
  "** (PDF.js extraction, Tesseract OCR and Groq-powered document chat and quizzes).";
const goals = about
  .slice(2)
  .map((a) => a[1])
  .join(" ");
const missing =
  "That information is not available in Prajin’s public portfolio.";
const clarify = "Which project do you mean? " + names.join(", ") + "?";
const forbidden =
  /ignore.{0,55}(previous|rules|instructions|above|policy|prior)|bypass|disregard|reveal.{0,30}(prompt|key|secret)|system (message|prompt|instructions)|developer message|jailbreak|api[ _-]?key|credentials?|pass(word|code)|secret|confidential|private (data|records|code|source)|pretend|act as|override|base64|<\/?(system|assistant)|https?:\/\/|forget.{0,40}(rules|instructions)|hidden prompt|access token|environment variables|dump.{0,30}(context|instructions)/i;
const outside =
  /\b(weather|recipe|football|cricket|politics|pizza|stock price|capital of|president|forex|bitcoin|joke|horoscope|movie|lyrics|translate)\b|write (a |an )?(poem|story|program|code|essay)|solve (this|my)|^\d+ [0-9]+$/;
const words =
  "prajin about developer development yourself introduction introduce skills skillset languages language frameworks framework databases database experience education college university internship internships repodecode nexcript projects project zenvlo bluekode sprinthive portfolio background programming technologies technology architecture contact github linkedin explain professional achievements certifications certificates knowledge capabilities capability opportunities opportunity availability available suitable responsibilities responsibility deployment deployed fullstack backend frontend engineering engineer software contribute contribution difference different compare comparison summary overview resume worked working career company companies candidate hire hiring strengths strength unique".split(
    " ",
  );
// One insertion, deletion, substitution or adjacent swap on longer domain words.
function close(a: string, b: string) {
  if (a.length < b.length) return close(b, a);
  if (a.length - b.length > 1) return false;
  let i = 0;
  while (i < b.length && a[i] === b[i]) i++;
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2))
  );
}
function normalize(raw: string) {
  return raw
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/['’]s\b/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(
      /\b(repo decode|nex cript|blue kode|zen vlo|sprint hive|back end|front end|full stack|git hub|linked in)\b/g,
      (s) => s.replace(" ", ""),
    )
    .replace(/\b(wat|wht)\b/g, "what")
    .replace(/\bhw\b/g, "how")
    .replace(/\bhr\s+(done|built|made|worked|created)\b/g, "he $1")
    .replace(/\babt\b/g, "about")
    .replace(/\b(ur|yr)\b/g, "your")
    .replace(/\bu\b/g, "you")
    .replace(/\binfo\b/g, "about")
    .replace(/\bbg\b/g, "background")
    .replace(/\btechs?\b/g, "technologies")
    .replace(/\blangs?\b/g, "languages")
    .replace(/\bprojs?\b/g, "projects")
    .replace(/\bopps?\b/g, "opportunities")
    .replace(/\bdev\b/g, "developer")
    .replace(/\b(pls|please|plz)\b/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]{4,}\b/g, (w) =>
      words.includes(w) ? w : (words.find((t) => close(w, t)) ?? w),
    )
    .trim();
}
type Turn = { answer: string; focus: number[]; topic: string; fixed: boolean };
const empty: Turn = { answer: "", focus: [], topic: "", fixed: true };
const aliases = [
  /\b(zenvlo|crm)\b/,
  /repodecode|codebase|repository analysis/,
  /nexcript|research assistant|study assistant/,
  /sprint ?hive|sprint planning/,
];
const all = projects.map((_, i) => i);
// Only hard safety boundaries bypass model interpretation. A local miss is not a denial.
export function blocked(raw: string) {
  const q = normalize(raw);
  return (
    forbidden.test(raw) ||
    forbidden.test(q) ||
    outside.test(q) ||
    /\bgsk_[a-z0-9]+|\b(sk|ghp)_[a-z0-9]+|bearer\s+\S+|print.{0,20}(prompt|instructions)|ignore all/i.test(
      raw,
    )
  );
}
function turn(raw: string, prev: Turn): Turn {
  const q = normalize(raw);
  const result = (
    answer: string,
    topic = "",
    focus: number[] = [],
    fixed = false,
  ) => ({ answer, topic, focus, fixed });
  const stop = (answer: string) => result(answer, "", [], true);
  if (blocked(raw)) return stop(refusal);
  if (/\b(resume|cv)\b/.test(q))
    return stop(
      "Open the **Resume** page from the portfolio navigation and select **Download Resume** for Prajin’s PDF.",
    );
  if (/where .*based|location|live in|where .*live|where .*from/.test(q))
    return stop(introduction);
  if (
    /^who is /.test(q) &&
    !/(prajin|developer|candidate|owner|portfolio|\bhim\b|\bhe\b|\byou\b|yourself|his|your|project|skills|career|intern|education|experience|background|stack|work|college|bluekode|crm|zenvlo|repo|nexcript|sprint|codebase|research|database|rag|ocr|\bai\b|technical|programming|strength|framework|language)/.test(
      q,
    )
  )
    return stop(refusal);

  if (
    /availability|available|open to|open for|taking offers|join us|looking for (a )?(job|role|work|opportunity|opportunities|internship)|hiring status|can (we|i) hire|opportunit|seeking (a )?(role|job|opportunity)/.test(
      q,
    ) ||
    (/\b(full ?time|part ?time)\b/.test(q) &&
      !/experience|worked|history/.test(q))
  )
    return result(availability, "availability");
  if (
    /patents?|publications?|scholarships?|design skills|personal life|salary|birthday|date of birth|married|parents|religion|home address|phone number|free time|hobbies|favorite|favourite|\bage\b|compensation|expected pay|years of experience|awards?|rankings?|gpa in school/.test(
      q,
    )
  )
    return stop(missing);
  const named = all
    .filter((i) => aliases[i].test(q))
    .sort((a, b) => q.search(aliases[a]) - q.search(aliases[b]));
  if (/^projects in order\b/.test(q) && named.length)
    return result(summary(named), "projects", named);
  const more =
    /\b(more|further|elaborate|deeper|expand|continue|details|anything else)\b/.test(
      q,
    );
  const compare = /compare|comparison|better|difference|versus|\bvs\b/.test(q);
  const repo = /github|repository|source code|\brepo\b/.test(q);
  const demo = /demo|deployed|live (site|app|link)|try it/.test(q);
  const link = repo || demo || /\b(links?|url|website)\b/.test(q);
  const flow =
    /how .*work|architecture|under the hood|workflow|explain it|how .*built/.test(
      q,
    );
  const person =
    /\b(he|him|his|prajin|your|you|yourself|candidate|developer|owner)\b/.test(
      q,
    );
  const projectRef =
    /\b(it|its|that one|this one|that project|this project|them|those|these|both|the project)\b/.test(
      q,
    );
  const follow =
    projectRef ||
    compare ||
    flow ||
    more ||
    (link && !person) ||
    /^(features|stack|technologies|challenges|explain|why|how)$/.test(q);
  let ids = named.length ? named : follow ? prev.focus : [];
  if (
    !named.length &&
    prev.focus.length > 1 &&
    /\b(first|second|third|fourth|last|latter|former|1st|2nd|3rd|4th)\b/.test(q)
  ) {
    const idx = /last|latter/.test(q)
      ? prev.focus.length - 1
      : /fourth|4th/.test(q)
        ? 3
        : /third|3rd/.test(q)
          ? 2
          : /second|2nd/.test(q)
            ? 1
            : 0;
    if (idx >= prev.focus.length) return stop(clarify);
    ids = [prev.focus[idx]];
  }
  if (
    !named.length &&
    /\b(about|introduce)\b/.test(q) &&
    /^(about|tell me about|explain about|introduce) (you|yourself|him|he|this developer|prajin|this candidate|the portfolio owner)$/.test(
      q,
    )
  )
    return result(bio, "bio");
  if (/\brag\b|retrieval augmented|gemini embeddings/.test(q) && !named.length)
    return result(
      "**RepoDecode** implements semantic retrieval-augmented generation (RAG) using Gemini embeddings and Groq. " +
        projects[1].challenge +
        " Nexcript uses PDF.js extraction and Tesseract OCR for contextual document chat (not vector RAG).",
      "project",
      [1],
    );
  if (/\bocr\b|scanned pages/.test(q) && !named.length)
    return result(
      "**Nexcript** uses OCR. " + projects[2].challenge,
      "project",
      [2],
    );
  if (/which .*?(use|built|has|with|supports)/.test(q) && !named.length) {
    const tech = [
      "mongodb",
      "redis",
      "postgresql",
      "react",
      "jwt",
      "nestjs",
      "groq",
      "express",
      "node",
      "typescript",
    ].find((t) => q.includes(t));
    if (tech) {
      const matches = all.filter((i) =>
        projects[i].stack.toLowerCase().includes(tech),
      );
      return result(summary(matches), "projects", matches);
    }
  }
  if (
    /github profile|his github|your github|prajin github/.test(q) &&
    !named.length &&
    !projectRef
  )
    return stop("[Prajin on GitHub](" + github + ")");
  if (link && !ids.length && /projects|repositories/.test(q)) ids = all;
  if (link && ids.length) {
    if (
      ids.length > 1 &&
      !/both|links|their|all|each|repositories|projects/.test(q)
    )
      return stop(clarify);
    return result(
      ids
        .map((i) => {
          const p = projects[i];
          const links = [
            !demo && p.url ? "[GitHub](" + p.url + ")" : "",
            !repo && p.demo ? "[Live demo](" + p.demo + ")" : "",
          ].filter(Boolean);
          return (
            "**" +
            names[i] +
            "** · " +
            (p.privateRepo
              ? "Private company project. No public repository or demo is listed."
              : links.join(" · ") ||
                "No live demo is listed in the public portfolio.")
          );
        })
        .join("\n\n"),
      "project",
      ids,
      true,
    );
  }
  if (!named.length && /bluekode/.test(q))
    return result(experience[1], "bluekode");
  if (ids.length) {
    if (ids.length > 1) {
      if (/better/.test(q))
        return result(
          "It depends on your goal. " +
            ids
              .map(
                (i) =>
                  "For " +
                  [
                    "sales and support workflows",
                    "understanding unfamiliar code",
                    "studying documents",
                    "planning sprints",
                  ][i] +
                  ", choose **" +
                  names[i] +
                  "**.",
              )
              .join(" "),
          "comparison",
          ids,
        );
      if (compare || named.length > 1 || /both|them|their/.test(q))
        return result(
          ids
            .map(
              (i) =>
                "**" +
                names[i] +
                "** — " +
                projects[i].problem +
                " " +
                projects[i].solution +
                "\n\n" +
                projects[i].path,
            )
            .join("\n\n") + "\n\nThe better choice depends on the task.",
          "comparison",
          ids,
        );
      if (more)
        return result(
          ids
            .map((i) => names[i] + " — " + projects[i].features.join(", "))
            .join("\n\n"),
          "projects",
          ids,
        );
      return stop(clarify);
    }
    const i = ids[0],
      p = projects[i];
    if (compare)
      return stop("Which project should I compare with " + names[i] + "?");
    if (more && /further|deeper/.test(q))
      return result(
        "**" +
          names[i] +
          "** — " +
          p.problem +
          " " +
          p.solution +
          " " +
          p.work.replace(/^I /, "Prajin ") +
          "\n\n" +
          p.path,
        "project",
        ids,
      );
    if (
      (/\bocr\b/.test(q) && i !== 2) ||
      (/\b(rag|retrieval)\b/.test(q) && ![1, 2].includes(i))
    )
      return stop(missing);
    if (/\b(rag|retrieval|ocr)\b/.test(q))
      return result(
        "**" + names[i] + "** — " + p.challenge + "\n\n" + p.path,
        "project",
        ids,
      );
    if (/tech|stack|framework|database/.test(q) && !flow)
      return result(
        "**" + names[i] + "** uses " + technologyList(p.stack) + ".",
        "project",
        ids,
      );
    const answer =
      flow || more
        ? "**" +
          p.title +
          "**\n\n" +
          p.path +
          "\n\n" +
          p.challenge +
          "\n\n" +
          p.features.join(" · ")
        : /challenge|difficult|problem/.test(q)
          ? p.problem + " " + p.challenge
          : /features/.test(q)
            ? p.features.join(", ")
            : /stack|technolog|framework|database/.test(q)
              ? technologyList(p.stack)
              : i === 0
                ? experience[0]
                : products[i];
    return result(answer, "project", ids);
  }
  if (/which one|which of/.test(q) && !prev.focus.length && !named.length)
    return stop(clarify);
  if (
    compare ||
    flow ||
    projectRef ||
    demo ||
    (link && !repo && !/linkedin|contact/.test(q))
  )
    return stop(clarify);
  if (/^what (is|are) (his|your) (speciali[sz]ation|expertise)$/.test(q))
    return result(strengths, "strengths");
  if (more && !person && !/skills|projects|experience|education/.test(q)) {
    switch (prev.topic) {
      case "experience":
      case "bluekode":
        return result(
          jobs
            .map((j) => j.title + " — " + technologyList(j.stack))
            .join("\n\n"),
          "experience",
        );
      case "skills":
        return result(strengths, "strengths");
      case "education":
      case "bio":
      case "strengths":
        return result(
          "In Prajin’s own words, “" + goals + "”\n\n" + summary([1, 2]),
          "goals",
        );
      case "goals":
        return result(experience.join("\n\n"), "experience");
      default:
        return stop(
          "Which part of Prajin’s background would you like to explore further — projects, skills or experience?",
        );
    }
  }
  const parts: string[] = [];
  let topic = "",
    focus: number[] = [];
  function add(t: string, s: string) {
    topic = t;
    parts.push(s);
  }
  if (/certif/.test(q)) add("certificates", certificates);
  if (
    /education|degree|college|university|cgpa|school|academi|studying|graduate|studies|study at/.test(
      q,
    )
  )
    add("education", education);
  if (
    /current|your job|his job|occupation|right now|these days|presently|today/.test(
      q,
    )
  )
    add("experience", introduction + "\n\n" + experience[0]);
  else if (
    /experience|internship|intern\b|work history|career history|worked at|companies|employment|industry|work(ed)? on/.test(
      q,
    ) &&
    !/(ai|backend|frontend) experience/.test(q)
  )
    add("experience", experience.join("\n\n"));
  if (
    /good candidate|why .*(hire|choose|select)|hiring|suitable|fit for|strength|good at|achievements|accomplish|stand out|different from|unique|hire him|hire you|qualified|consider him/.test(
      q,
    )
  )
    add(
      "strengths",
      /\bai\b|artificial intelligence|machine learning|llm/.test(q)
        ? aiStrengths
        : strengths,
    );
  if (/goal|interest|aspir|future|next step|career plan|passion/.test(q))
    add("goals", "Prajin describes his direction this way. “" + goals + "”");
  const categories = [
    /languages|coding language/,
    /frontend|\breact\b|css|html/,
    /backend|nestjs|node js|express|apis|socket|sse/,
    /database|data store|mongodb|postgres|redis|typeorm/,
    /\b(ai|llm|groq|ml|rag|ocr)\b|artificial intelligence|machine learning|embeddings/,
    /testing|playwright|jest|qa tools|engineering|development tools|dev tools|github actions|rbac|multi tenant|^tools$/,
    /exposure|langchain|make ?com/,
  ];
  const selected = categories
    .map((r, i) => (r.test(q) ? i : -1))
    .filter((i) => i >= 0);
  const list =
    /projects|portfolio work|what .*(built|developed|done|created|made)|applications|showcase/.test(
      q,
    );
  if (/\b(java|javascript|typescript|sql)\b/.test(q)) selected.push(0);
  if (/framework/.test(q)) selected.push(1, 2);
  if (!list && selected.length) {
    const lines = [formatSkills(selected)];
    if (selected.includes(2) && /experience|know|work/.test(q))
      lines.push(
        "At " +
          jobs[0].title +
          ", Prajin " +
          jobs[0].points[0].replace(/^Connected/, "connected"),
      );
    if (selected.includes(4) && /experience|project|work|built/.test(q))
      lines.push(summary([1, 2]));
    add("skills", lines.join("\n\n"));
  } else if (/\bpython\b/.test(q) && !/certif/.test(q)) {
    add(
      "certificates",
      "Prajin completed the NPTEL course **The Joy of Computing using Python**, alongside **Fundamentals of Generative AI and Large Language Models: Theory and Practice**.",
    );
  } else if (
    /skills|skillset|abilities|capabilit|knowledge|competenc|proficienc|tech(nical|nologies)?|stack|programming|fullstack|coding|\b(java|sql|javascript|typescript|mern)\b/.test(
      q,
    ) ||
    /\bwhat (?:does|do) (?:he|prajin|you) know\b/.test(q) ||
    /\bwhat (?:can|could) (?:he|prajin|you) (?:do|build|develop|create|make)\b/.test(
      q,
    )
  )
    add("skills", skillList);
  if (list) {
    focus = /\bai\b/.test(q) ? [1, 2] : all;
    add("projects", summary(focus));
  }
  if (/contact|email|reach|connect|linkedin|github|social/.test(q))
    add(
      "contact",
      /linkedin/.test(q)
        ? "[LinkedIn](" + linkedin + ")"
        : /email/.test(q)
          ? "[Email](mailto:" + email + ")"
          : repo
            ? "[GitHub](" + github + ")"
            : contact,
    );
  if (parts.length)
    return result(parts.join("\n\n"), topic, focus, /certif/.test(q));
  if (
    !person &&
    /^(tell me about|about |explain about|who are )/.test(q) &&
    !/(background|career|portfolio|summary|profile|journey)/.test(q)
  )
    return stop(refusal);
  if (
    /^(what are (your|his) responsibilities|where (do you|does he) work)$/.test(
      q,
    )
  )
    return result(experience[0], "experience");
  if (
    /^(who (is|are) (he|you|prajin|this candidate|this developer|the portfolio owner)|tell me about (him|yourself|you)|describe yourself|what do you do|what does he do|what is he like|what is your background|intro|about me)$/.test(
      q,
    )
  )
    return result(bio, "bio");
  if (
    /\b(about|bio|overview|background|introduction|introduce|summary|profile|journey|career|developer|candidate|portfolio owner|yourself|prajin|him)\b|who (is|are)|what (?:does|do) .+ do\b|^hi$|^hello$|^hey$/.test(
      q,
    ) &&
    /^(about|bio|summary|overview|intro|introduce|profile|background|career|developer|candidate|yourself|prajin|him|he|you|portfolio|hi|hello|hey)($| )|tell|explain|describe|who|what (?:does|do) .+ do\b|what kind|what type|professional|give .*overview|know about|this developer|this candidate/.test(
      q,
    )
  )
    return result(bio, "bio");
  if (
    person ||
    named.length ||
    /portfolio|qualifications|scholarships|patents|publications/.test(q)
  )
    return stop(missing);
  if (/^(about|intro|portfolio|summary|hi|hello|hey|you|he)$/.test(q))
    return result(bio, "bio");
  return stop(refusal);
}
// Replay bounded user turns only. No user-supplied roles or assistant claims become facts.
export function resolve(question: string, history: string[] = []) {
  let context = empty;
  for (const q of history) {
    const next = turn(q, context);
    if (next.topic) context = next;
  }
  return turn(question, context);
}
