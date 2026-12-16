import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const timing = { lead: 480, type: 75, hold: 1800, erase: 38, gap: 250 };
export function Typewriter({ titles }: { titles: readonly string[] }) {
  const reduced = useReducedMotion();
  const [text, setText] = useState("");
  useEffect(() => {
    if (reduced) return;
    let index = 0,
      length = 0,
      erasing = false;
    setText("");
    function step() {
      const title = titles[index];
      length += erasing ? -1 : 1;
      setText(title.slice(0, length));
      let delay = erasing ? timing.erase : timing.type;
      if (length === title.length) {
        erasing = true;
        delay = timing.hold;
      } else if (length === 0) {
        index = (index + 1) % titles.length;
        erasing = false;
        delay = timing.gap;
      }
      timer = window.setTimeout(step, delay);
    }
    let timer = window.setTimeout(step, timing.lead);
    return () => clearTimeout(timer);
  }, [titles, reduced]);
  return (
    <div className="role" aria-live="off">
      <span className="sr-only">{titles[0]}</span>
      <span aria-hidden="true" className="typed">
        {reduced ? titles[0] : text}
      </span>
      <i aria-hidden="true" />
    </div>
  );
}
