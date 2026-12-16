import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Search } from "lucide-react";
import {
  nav,
  about,
  projects,
  jobs,
  skills,
  school,
  degree,
  email,
  linkedin,
  github,
} from "../data/profile";
import type { Action } from "../types";
const responses: Record<string, string> = {
  status: "Tenkasi, Tamil Nadu, India",
  stack: "React · TypeScript · Node.js · PostgreSQL",
  whoami: "Prajin M • Software & AI Developer",
  about: about[1][1],
  experience: jobs.map((j) => j.title + " · " + j.role).join("\n"),
  skills: skills.map((s) => s[2]).join("\n"),
  projects: projects.map((p) => p.title).join("\n"),
  education: school + " · " + degree,
  contact: email,
  linkedin,
  github,
  resume: "Opening résumé…",
  home: "Welcome back.",
  help: "",
  clear: "",
};
responses.help = Object.keys(responses).join("  ");
export function ConsoleBox({ actions }: { actions: Action[] }) {
  const [log, set] = useState<string[]>(["whoami", "stack"]),
    history = useRef<string[]>([]),
    pos = useRef(0),
    body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = body.current!;
    el.scrollTop = el.scrollHeight;
  }, [log]);
  return (
    <div className="terminal">
      <div className="bar">
        <i />
        <i />
        <i />
        <span>
          <Terminal size={15} /> prajin@portfolio: ~
        </span>
      </div>
      <div
        className="console"
        ref={body}
        onClick={(e) => {
          if (
            !window.getSelection()?.toString() &&
            !(e.target instanceof HTMLButtonElement)
          )
            body.current?.querySelector("input")?.focus();
        }}
      >
        <div role="log">
          {log.map((cmd, i) => (
            <div
              className={
                "entry" +
                (log.length === 2 && log[1] === "stack" ? " boot" : "")
              }
              key={i}
            >
              <span className="cmd">
                <b>❯</b>{" "}
                <span
                  style={{
                    animationTimingFunction:
                      "steps(" + Math.max(1, cmd.length) + ")",
                  }}
                >
                  {cmd}
                </span>
              </span>
              <div>
                {cmd === "stack" ? (
                  <>
                    <strong className="outputLine">{responses.stack}</strong>
                    <span
                      className="outputLine"
                      style={{ animationDelay: "var(--second)" }}
                    >
                      Tenkasi, Tamil Nadu, India
                    </span>
                  </>
                ) : Object.hasOwn(responses, cmd) ? (
                  responses[cmd].split("\n").map((line, k) => (
                    <span
                      className="outputLine"
                      key={k}
                      style={{
                        animationDelay:
                          "calc(var(--output) + " + Math.min(k, 8) * 95 + "ms)",
                      }}
                    >
                      {line}
                    </span>
                  ))
                ) : (
                  <span className="outputLine">Unknown command. Try help.</span>
                )}
              </div>
            </div>
          ))}
        </div>
        {log.length === 2 && log[1] === "stack" && (
          <p>
            Type <button onClick={() => run("help")}>'help'</button> to explore
            available commands.
          </p>
        )}
        <form
          className="flex items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const input = body.current!.querySelector("input")!;
            run(input.value);
            input.value = "";
          }}
        >
          <b>❯</b>
          <input
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
            placeholder=" "
            onKeyDown={(e) => {
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                pos.current = Math.max(
                  0,
                  Math.min(
                    history.current.length,
                    pos.current + (e.key === "ArrowUp" ? -1 : 1),
                  ),
                );
                e.currentTarget.value = history.current[pos.current] || "";
              }
            }}
          />
          <i />
        </form>
      </div>
    </div>
  );
  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    pos.current = history.current.push(cmd);
    set(cmd === "clear" ? [] : [...log, cmd]);
    if (Object.hasOwn(responses, cmd))
      actions.find((a) => a.label.toLowerCase() === cmd)?.run();
  }
}
export function Palette({
  actions,
  close,
}: {
  actions: Action[];
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    [q, query] = useState(""),
    [i, index] = useState(0);
  const list = actions.filter((a) =>
    a.label.toLowerCase().includes(q.toLowerCase()),
  );
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  useEffect(() => {
    ref.current?.querySelector(".chosen")?.scrollIntoView({ block: "nearest" });
  }, [i, q]);
  function choose(a: Action) {
    ref.current?.close();
    close();
    a.run();
  }
  return (
    <motion.dialog
      initial={{ opacity: 0, y: -8, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.14 }}
      ref={ref}
      aria-label="Command palette"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key.startsWith("Arrow") && list.length) {
          e.preventDefault();
          index(
            (i + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length,
          );
        }
        if (
          e.key === "Enter" &&
          e.target instanceof HTMLInputElement &&
          list[i]
        )
          choose(list[i]);
      }}
    >
      <div>
        <label className="flex gap-3 items-center">
          <Search />
          <input
            autoFocus
            placeholder="Search pages, projects and actions"
            aria-label="Search commands"
            value={q}
            onChange={(e) => {
              query(e.target.value);
              index(0);
            }}
          />
          <button onClick={close}>Esc</button>
        </label>
        <div className="max-h-[48vh] overflow-y-auto">
          {list.map((a, k) => (
            <button
              className={i === k ? "chosen" : ""}
              key={a.label}
              onClick={() => choose(a)}
            >
              {nav.includes(a.label) ? "↳ " : ""}
              {a.label}
            </button>
          ))}
          {!list.length && <p>No matches</p>}
        </div>
      </div>
    </motion.dialog>
  );
}
