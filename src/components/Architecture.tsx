import { useEffect, useState } from "react";
import {
  ReactFlow,
  Background,
  MarkerType,
  Position,
  type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useReducedMotion } from "framer-motion";
import {
  Monitor,
  Server,
  LockKeyhole,
  Database,
  BrainCircuit,
  Workflow,
  FileText,
  ZoomIn,
  ZoomOut,
  Scan,
  RotateCcw,
  Maximize2,
  Play,
  Pause,
} from "lucide-react";
import { Expanded } from "./Showcase";
import { maps } from "../data/architecture";
import { projects } from "../data/profile";
const rows = [
  [[0], [1], [2], [3], [4, 5]],
  [[0], [1], [2], [3], [4], [5, 7], [6, 8]],
  [[0], [1], [2], [3], [4, 5], [6], [7], [8, 9, 10]],
  [[0], [1], [2], [3], [4, 5, 6]],
];
function icon(name: string) {
  return name === "Frontend"
    ? Monitor
    : /Access|Permissions/.test(name)
      ? LockKeyhole
      : /store|Documents|Data layer/.test(name)
        ? Database
        : /Answer|assistant|model/.test(name)
          ? BrainCircuit
          : /API|service|Service/.test(name)
            ? Server
            : /text|Summary/.test(name)
              ? FileText
              : Workflow;
}
export function Architecture({ i }: { i: number }) {
  const [full, expand] = useState(false),
    [selected, select] = useState(0),
    [step, setStep] = useState(-1),
    [playing, play] = useState(false);
  const reduced = useReducedMotion(),
    { parts, steps, edges } = maps[i];
  const [name, tech, description] = parts[selected];
  const last = steps.length - 1;
  useEffect(() => {
    if (!playing) return;
    if (step === last) {
      play(false);
      return;
    }
    const timer = setTimeout(() => {
      select(steps[step + 1][0]);
      setStep(step + 1);
    }, 1650);
    return () => clearTimeout(timer);
  }, [playing, step, last, steps]);
  function choose(n: number) {
    play(false);
    setStep(-1);
    select(n);
  }
  function change(k: number) {
    setStep(k);
    select(steps[k][0]);
  }
  const neighbors = edges.flatMap(([a, b]) =>
    a === selected ? [parts[b][0]] : b === selected ? [parts[a][0]] : [],
  );
  const nodes = rows[i].flatMap((row, r) =>
    row.map((id, k) => {
      const Icon = icon(parts[id][0]);
      return {
        id: String(id),
        position: { x: (k - (row.length - 1) / 2) * 205, y: r * 96 },
        data: {
          label: (
            <span>
              <Icon size={17} />
              {parts[id][0]}
            </span>
          ),
        },
        ariaLabel: parts[id][0],
        selected: selected === id,
        style: { animationDelay: r * 80 + "ms" },
        sourcePosition: Position.Bottom,
        targetPosition: Position.Top,
      };
    }),
  );
  const prev = step > 0 ? steps[step - 1][0] : -1;
  const lines = edges.map(([a, b], k) => {
    const active =
      (prev === a && selected === b) || (prev === b && selected === a);
    const reverse = active && prev === b;
    return {
      id: String(k),
      source: String(a),
      target: String(b),
      type: "smoothstep",
      animated: !reduced && (active || step < 0),
      className: active ? (reverse ? "tracing reverse" : "tracing") : "",
      style: { animationDelay: k * 45 + "ms", strokeWidth: active ? 4 : 1.5 },
      [reverse ? "markerStart" : "markerEnd"]: {
        type: MarkerType.ArrowClosed,
        color: active ? "#13bfdc" : "#6695ae",
      },
    };
  });
  const body = (large: boolean) => (
    <div className="mapBody">
      <MapView
        key={large ? "large" : "normal"}
        nodes={nodes}
        lines={lines}
        choose={choose}
        reset={() => choose(0)}
        expand={large ? undefined : () => expand(true)}
      />
      <div className="mapInfo">
        <small>
          {i === 0 ? "Conceptual CRM example" : "Project architecture"}
        </small>
        <h3>{name}</h3>
        <code>{tech}</code>
        <p>{description}</p>
        <p>Connects with {neighbors.join(", ")}.</p>
        <label>
          Inspect component
          <select
            value={selected}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {parts.map(([n], k) => (
              <option key={n} value={k}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <div className="simSteps">
          <small>Simulation only · no network requests</small>
          <p role="status">
            {step < 0
              ? "Follow a sample request from the interface and back."
              : step + 1 + " / " + steps.length + " · " + steps[step][1]}
          </p>
          <div className="flex gap-2 flex-wrap">
            <button
              className="btn primary"
              onClick={() => {
                if (step < 0 || step === last) change(0);
                play(!playing);
              }}
            >
              {playing ? <Pause /> : <Play />}
              {playing
                ? "Pause"
                : step < 0
                  ? "Simulate Request Flow"
                  : step === last
                    ? "Replay"
                    : "Continue"}
            </button>
            <button
              className="btn"
              onClick={() => {
                play(false);
                change(step === last ? 0 : step + 1);
              }}
            >
              Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <div className="architecture">
      {full ? (
        <Expanded title={projects[i].title} onClose={() => expand(false)}>
          {body(true)}
        </Expanded>
      ) : (
        body(false)
      )}
    </div>
  );
}
type ViewProps = {
  nodes: React.ComponentProps<typeof ReactFlow>["nodes"];
  lines: React.ComponentProps<typeof ReactFlow>["edges"];
  choose: (n: number) => void;
  reset: () => void;
  expand?: () => void;
};
function MapView({ nodes, lines, choose, reset, expand }: ViewProps) {
  const [api, set] = useState<ReactFlowInstance>();
  function fit() {
    void api?.fitView({ padding: 0.1, duration: 0 });
  }
  useEffect(() => {
    if (!api) return;
    const refresh = () => void api.fitView({ padding: 0.1, duration: 0 });
    window.addEventListener("resize", refresh);
    return () => window.removeEventListener("resize", refresh);
  }, [api]);
  return (
    <div className="mapPane">
      <div className="mapTools">
        <button aria-label="Zoom in" onClick={() => api?.zoomIn()}>
          <ZoomIn />
        </button>
        <button aria-label="Zoom out" onClick={() => api?.zoomOut()}>
          <ZoomOut />
        </button>
        <button aria-label="Fit diagram" onClick={fit}>
          <Scan />
        </button>
        <button
          aria-label="Reset diagram"
          onClick={() => {
            reset();
            fit();
          }}
        >
          <RotateCcw />
        </button>
        {expand && (
          <button aria-label="Expand diagram" onClick={expand}>
            <Maximize2 />
          </button>
        )}
      </div>
      <div className="canvasMap">
        <ReactFlow
          nodes={nodes}
          edges={lines}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          onInit={set}
          onNodeClick={(_, node) => choose(Number(node.id))}
          fitView
          fitViewOptions={{ padding: 0.1 }}
          minZoom={0.16}
          maxZoom={2}
          zoomOnScroll={false}
          preventScrolling={false}
          panOnDrag
        >
          <Background gap={20} />
        </ReactFlow>
      </div>
    </div>
  );
}
