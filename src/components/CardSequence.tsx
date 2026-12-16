import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useSyncExternalStore } from "react";
import { Card } from "./Common";
const compact = matchMedia("(max-width:850px)");
function subscribe(notify: () => void) {
  compact.addEventListener("change", notify);
  return () => compact.removeEventListener("change", notify);
}
const group: Variants = {
  rest: {},
  show: (delay: number) => ({
    transition: { delayChildren: delay, staggerChildren: 0.18 },
  }),
};
const item: Variants = {
  rest: (side: number) => ({
    opacity: 0,
    scale: 0.97,
    x: side * 60,
    y: side ? 0 : 44,
  }),
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.58, ease: [0.18, 0.78, 0.22, 1] },
  },
};
// Each row has its own viewport trigger so unseen cards don't animate off screen.
export function CardSequence({ ids }: { ids: number[] }) {
  const narrow = useSyncExternalStore(subscribe, () => compact.matches);
  const reduced = useReducedMotion();
  const cols = narrow ? 1 : 2;
  const rows = Array.from({ length: Math.ceil(ids.length / cols) }, (_, i) =>
    ids.slice(i * cols, (i + 1) * cols),
  );
  return (
    <div className="cardSequence">
      {rows.map((row, r) => (
        <motion.div
          key={row.join("-")}
          className="grid2 motionRow"
          variants={group}
          custom={r === 0 ? 0.28 : narrow ? 0.14 : 0.64}
          initial={reduced ? false : "rest"}
          whileInView="show"
          animate={reduced ? "show" : undefined}
          viewport={{ once: true, amount: "some", margin: "0px 0px 20px 0px" }}
        >
          {row.map((id, k) => (
            <motion.div
              key={id}
              className="cardSlot"
              variants={item}
              custom={narrow ? 0 : k === 0 ? -1 : 1}
            >
              <Card i={id} />
            </motion.div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
