import { useContext, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ReactFlow, Background, Position } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Commands } from "../context/actions";
import { ConsoleBox } from "../components/Console";
import { Title } from "../components/Common";
import { layers } from "../data/profile";
const names = Object.keys(layers) as (keyof typeof layers)[];
const coords = [
  [0, 0],
  [0, 90],
  [0, 180],
  [0, 270],
  [-170, 390],
  [0, 390],
  [170, 390],
];
function Architecture() {
  const [params, set] = useSearchParams();
  useEffect(() => {
    if (location.href.includes("layer="))
      document
        .getElementById("architecture")
        ?.scrollIntoView({ block: "center" });
  }, []);
  const selected = names.find((n) => n === params.get("layer")) || names[0];
  const nodes = names.map((id, i) => ({
    id,
    data: { label: id },
    style: { animationDelay: i * 75 + "ms" },
    position: { x: coords[i][0], y: coords[i][1] },
    sourcePosition: Position.Bottom,
    targetPosition: Position.Top,
    selected: id === selected,
  }));
  const edges = names.slice(1).map((target, i) => ({
    id: target,
    source: names[Math.min(i, 3)],
    style: { animationDelay: (i + 1) * 75 + "ms" },
    target,
    animated: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  }));
  function choose(layer: string) {
    set({ layer }, { preventScrollReset: true, replace: true });
  }
  return (
    <section className="card">
      <h2>System architecture</h2>
      <p>
        Representative full-stack example. Select a component to see its
        responsibility.
      </p>
      <div id="architecture" style={{ height: 340 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodesDraggable={false}
          nodesConnectable={false}
          zoomOnScroll={false}
          panOnDrag={false}
          fitView
          minZoom={0.2}
          onNodeClick={(_, n) => choose(n.id)}
        >
          <Background />
        </ReactFlow>
      </div>
      <div className="options">
        {names.map((n) => (
          <button
            key={n}
            aria-pressed={selected === n}
            onClick={() => choose(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <p key={selected} aria-live="polite">
        {layers[selected]}
      </p>
    </section>
  );
}
function Simulator() {
  const [method, change] = useState("GET"),
    [body, edit] = useState('{"title":"Review API"}'),
    [headers, head] = useState('{"Content-Type":"application/json"}'),
    [task, save] = useState<string | null>("Explore portfolio"),
    [output, show] = useState("Run a request to see the response.");
  function run() {
    function reply(status: string, data?: unknown) {
      show(
        "HTTP " + status + (data ? "\n" + JSON.stringify(data, null, 2) : ""),
      );
    }
    try {
      const h = JSON.parse(headers);
      if (
        !h ||
        typeof h !== "object" ||
        Array.isArray(h) ||
        Object.values(h).some((v) => typeof v !== "string")
      )
        return reply("400 Invalid headers");
      if (method === "GET")
        return task
          ? reply("200 OK", { id: 1, title: task })
          : reply("404 Not Found");
      if (method === "DELETE") {
        if (!task) return reply("404 Not Found");
        save(null);
        return reply("204 No Content");
      }
      if (!new Headers(h).get("content-type")?.startsWith("application/json"))
        return reply("415 Unsupported Media Type");
      const data = JSON.parse(body);
      if (typeof data?.title !== "string" || !data.title.trim())
        return reply("422 Expected a nonempty title");
      if (method === "POST" && task)
        return reply("409 Conflict", {
          hint: "Delete the existing task first.",
        });
      if (method === "PATCH" && !task) return reply("404 Not Found");
      save(data.title);
      reply(method === "POST" ? "201 Created" : "200 OK", {
        id: 1,
        title: data.title,
      });
    } catch {
      reply("400 Bad Request", {
        error: "Check JSON syntax and header names.",
      });
    }
  }
  return (
    <section className="card simulator">
      <small>Local simulation · no network</small>
      <h2>REST API playground</h2>
      <p>
        One task slot. Read, update or delete the task, then create it again.
        Changes reset when you leave.
      </p>
      <div className="options">
        {["GET", "POST", "PATCH", "DELETE"].map((m) => (
          <button key={m} aria-pressed={method === m} onClick={() => change(m)}>
            {m}
          </button>
        ))}
      </div>
      <code>
        {method} /tasks{method === "POST" ? "" : "/1"}
      </code>
      <label>
        Request headers (JSON)
        <textarea value={headers} onChange={(e) => head(e.target.value)} />
      </label>
      {["POST", "PATCH"].includes(method) && (
        <label>
          JSON body
          <textarea value={body} onChange={(e) => edit(e.target.value)} />
        </label>
      )}
      <button className="btn primary" onClick={run}>
        Run request
      </button>
      <pre key={output} role="status">
        {output}
      </pre>
    </section>
  );
}
export default function Lab() {
  return (
    <>
      <Title
        tag="Developer lab"
        title="Playground"
        desc="Try help in the terminal or press Ctrl / Cmd + K to search the site."
      />
      <div className="grid2 lab">
        <div>
          <ConsoleBox actions={useContext(Commands).actions} />
          <Simulator />
        </div>
        <Architecture />
      </div>
    </>
  );
}
