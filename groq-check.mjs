// Runs the same Vite dev middleware and real provider path on a temporary loopback port.
import { createServer } from "vite";
const server = await createServer({
  server: { host: "127.0.0.1", port: 0, open: false, hmr: false },
});
try {
  await server.listen();
  const { port } = server.httpServer.address();
  const reply = await fetch("http://127.0.0.1:" + port + "/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question: "What technologies are used in it?",
      history: [
        "What projects has Prajin developed?",
        "Explain the second one.",
      ],
    }),
    signal: AbortSignal.timeout(19000),
  });
  const result = await reply.json();
  if (reply.ok && result.source === "groq" && result.answer?.trim()) {
    console.log(
      "Groq returned a model response. Review the answer for RepoDecode and its technology stack.\n",
      result.answer,
    );
  } else {
    console.error(
      "No verified Groq response:",
      "See the server log above",
      "— see GROQ.md. No key or provider response is printed.",
    );
    process.exitCode = 1;
  }
} finally {
  await server.close();
}
