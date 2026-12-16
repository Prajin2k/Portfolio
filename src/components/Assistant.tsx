import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Minus, Send, Trash2, X, Sparkles } from "lucide-react";
import { safeLinks, containsStatus } from "../data/knowledge";
import { projects } from "../data/profile";
import { resolve } from "../data/dialogue";
import "../styles/assistant.css";
// Remember the actual order in the answer, without storing model prose as trusted history.
function projectOrder(text: string) {
  const words = text.toLowerCase();
  const ordered = projects
    .map((p) => p.title.split(" —")[0])
    .map((name) => ({ name, index: words.indexOf(name.toLowerCase()) }))
    .filter((x) => x.index >= 0)
    .sort((a, b) => a.index - b.index)
    .map((x) => x.name);
  if (ordered.length > 1) return "Projects in order: " + ordered.join(", ");
  return ordered[0] ?? "";
}
const Markdown = lazy(() => import("react-markdown"));
const examples = [
  "What are Prajin's technical skills?",
  "Tell me about his experience at Zenvlo CRM.",
  "What AI projects has he developed?",
  "Explain the architecture of RepoDecode.",
  "What backend technologies does he know?",
  "How can I contact Prajin?",
  "Is Prajin available for software development opportunities?",
];
type Message = {
  text: string;
  user?: boolean;
  anchor?: string;
};
export default function Assistant() {
  const [open, setOpen] = useState(false),
    [messages, set] = useState<Message[]>([]),
    [draft, edit] = useState(""),
    [busy, wait] = useState(false);
  const request = useRef<AbortController | null>(null),
    log = useRef<HTMLDivElement>(null),
    launch = useRef<HTMLButtonElement>(null),
    reduced = useReducedMotion();
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = messages.length ? el.scrollHeight : 0;
  }, [messages, busy, open]);
  function clear() {
    request.current?.abort();
    request.current = null;
    wait(false);
    set([]);
    edit("");
  }
  function hide(close = false) {
    if (close) clear();
    setOpen(false);
    requestAnimationFrame(() => launch.current?.focus());
  }
  async function submit(q: string) {
    const question = q.trim();
    if (!question || busy || question.length > 500) return;
    const history = messages
      .filter((m) => m.user)
      .slice(-4)
      .map((m) => m.anchor ?? m.text);
    const resolved = resolve(question, history);
    const anchor = resolved.focus.length
      ? resolved.focus
          .map((i) => projects[i].title.split(" —")[0])
          .join(" and ")
      : undefined;
    set((m) => [
      ...m.slice(-22),
      {
        text: question,
        user: true,
        anchor: resolved.topic === "projects" ? question : anchor,
      },
    ]);
    edit("");
    wait(true);
    const ctrl = new AbortController();
    request.current = ctrl;
    const timer = setTimeout(() => ctrl.abort(), 17500);
    let answer: Message = {
      text: resolved.answer,
    };
    try {
      if (location.protocol !== "file:") {
        const r = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, history }),
          signal: ctrl.signal,
        });
        const data = await r.json();
        if (
          typeof data.answer === "string" &&
          data.answer.trim() &&
          !containsStatus(data.answer)
        ) {
          if (r.ok && data.source === "groq") {
            answer = {
              text: data.answer,
              anchor: projectOrder(data.answer) || undefined,
            };
          } else if (data.source === "policy" && r.ok) {
            answer = { text: data.answer };
          }
          // For other responses use the verified local answer. Never render an error payload.
        }
      }
    } catch {
      /* Keep the locally resolved answer on disconnect, malformed data or timeout. */
    } finally {
      clearTimeout(timer);
      if (request.current === ctrl) {
        request.current = null;
        set((m) => {
          const last = m[m.length - 1];
          if (!answer.anchor || !last?.user) return [...m, answer];
          return [
            ...m.slice(0, -1),
            { ...last, anchor: answer.anchor },
            answer,
          ];
        });
        wait(false);
      }
    }
  }
  return (
    <div className="assistant">
      <button
        className="askLaunch"
        aria-label="Ask Prajin AI"
        aria-expanded={open}
        ref={launch}
        onClick={() => (open ? hide() : setOpen(true))}
      >
        <MessageCircle />
        <span>Ask Prajin AI</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask Prajin AI"
            className="chatPanel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onKeyDown={(e) => {
              if (e.key === "Escape") hide();
            }}
          >
            <div className="chatTop">
              <Sparkles size={19} />
              <strong>Ask Prajin AI</strong>
              <button
                aria-label="Clear conversation"
                title="Clear conversation"
                onClick={clear}
              >
                <Trash2 />
              </button>
              <button
                aria-label="Minimize chat"
                title="Minimize"
                onClick={() => hide()}
              >
                <Minus />
              </button>
              <button
                aria-label="Close and clear chat"
                title="Close and clear"
                onClick={() => hide(true)}
              >
                <X />
              </button>
            </div>
            <div className="chatLog" role="log" aria-live="polite" ref={log}>
              <p>
                Hi! I'm Prajin's AI portfolio assistant. Ask me about his
                technical skills, projects, professional experience, education
                or software development journey.
              </p>
              {messages.length === 0 && (
                <div className="suggestions">
                  {examples.map((q) => (
                    <button key={q} onClick={() => submit(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m, k) => (
                <div className={m.user ? "bubble visitor" : "bubble"} key={k}>
                  {m.user ? (
                    m.text
                  ) : (
                    <>
                      <Suspense fallback={m.text}>
                        <Markdown
                          skipHtml
                          allowedElements={[
                            "p",
                            "strong",
                            "em",
                            "ul",
                            "li",
                            "ol",
                            "code",
                            "pre",
                            "a",
                            "br",
                            "h2",
                            "h3",
                            "blockquote",
                          ]}
                          unwrapDisallowed
                          components={{
                            a: ({ href, children }) =>
                              href && safeLinks.has(href) ? (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {children}
                                </a>
                              ) : (
                                <span>{children}</span>
                              ),
                          }}
                        >
                          {m.text}
                        </Markdown>
                      </Suspense>
                    </>
                  )}
                </div>
              ))}
              {busy && (
                <span role="status" className="thinking">
                  Thinking…
                </span>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(draft);
              }}
            >
              <input
                autoFocus
                value={draft}
                maxLength={500}
                onChange={(e) => edit(e.target.value)}
                aria-label="Portfolio question"
                placeholder="Ask about Prajin…"
              />
              <button
                aria-label="Send question"
                disabled={busy || !draft.trim()}
              >
                <Send size={18} />
              </button>
            </form>
            <div className="privacy">
              AI requests may go to Groq. Avoid personal or sensitive details.
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
