import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/profile";
const images = import.meta.glob<string>("../assets/showcase/*.webp", {
  eager: true,
  import: "default",
});
const screens: Record<number, string[][]> = {
  1: [
    [
      "repodecode",
      "RepoDecode introduces repository analysis and links to an interactive demonstration.",
    ],
    [
      "repofeatures",
      "The public demo explains a sample project and offers refactoring and test prompts.",
    ],
    [
      "repodecodelogin",
      "Sign in with a username or email to reach a private workspace.",
    ],
  ],
  2: [
    [
      "nexcript",
      "The sign-in screen introduces document summaries, quizzes and flashcards.",
    ],
    [
      "nexcriptregister",
      "New learners create an account before uploading their study materials.",
    ],
  ],
  3: [
    [
      "sprintlanding",
      "Sprint Hive introduces project planning and issue tracking.",
    ],
    [
      "sprintdashboard",
      "The dashboard groups project progress, task totals and recent activity.",
    ],
    [
      "sprintprojects",
      "The projects view offers a starting point for a new project.",
    ],
    [
      "sprintanalytics",
      "The analytics view shows where project metrics appear once data is available.",
    ],
  ],
};
export function Expanded({
  children,
  title,
  onClose,
}: {
  children: ReactNode;
  title: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!,
      old = document.body.style.overflow;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      className="expanded"
      aria-label={title}
      ref={ref}
      onCancel={onClose}
    >
      <div className="expandHead">
        <strong>{title}</strong>
        <button
          className="icon"
          aria-label="Close fullscreen"
          onClick={onClose}
        >
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function Showcase({ i }: { i: number }) {
  const [[index, dir], select] = useState([0, 1]),
    [full, expand] = useState(false),
    start = useRef<number | null>(null),
    reduced = useReducedMotion();
  const list = screens[i];
  if (!list) return null;
  const [src, caption] = list[index],
    title = projects[i].title;
  function step(d: number) {
    select(([n]) => [(n + d + list.length) % list.length, d]);
  }
  const display = (large: boolean) => (
    <div
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={(e) => {
        start.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (start.current === null) return;
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        start.current = null;
      }}
    >
      <div className="browserTop">
        <span aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {projects[i].demo?.replace("https://", "") || "Sprint Hive"}
        {!large && (
          <button aria-label="Expand screenshot" onClick={() => expand(true)}>
            <Maximize2 size={17} />
          </button>
        )}
      </div>
      <button
        className="screen"
        aria-label={
          large ? "Exit screenshot preview" : "Open screenshot fullscreen"
        }
        onClick={() => expand(!large)}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.img
            loading="lazy"
            key={src}
            alt={caption}
            src={images["../assets/showcase/" + src + ".webp"]}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d * 60 + "%", opacity: 0 }),
              exit: (d: number) => ({ x: -d * 60 + "%", opacity: 0 }),
            }}
            initial="enter"
            animate={{ x: 0, opacity: 1 }}
            exit="exit"
            transition={{ duration: reduced ? 0 : 0.32 }}
          />
        </AnimatePresence>
      </button>
      <div className="galleryControls">
        <button aria-label="Previous screenshot" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <span>
          {index + 1} / {list.length}
        </span>
        <button aria-label="Next screenshot" onClick={() => step(1)}>
          <ChevronRight />
        </button>
        <p aria-live="polite">{caption}</p>
      </div>
    </div>
  );
  return (
    <section className="showcase">
      <small>Application preview</small>
      {display(false)}
      {full && (
        <Expanded title={title} onClose={() => expand(false)}>
          {display(true)}
        </Expanded>
      )}
    </section>
  );
}
