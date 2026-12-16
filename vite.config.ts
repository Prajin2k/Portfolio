import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import {
  defineConfig,
  loadEnv,
  type PreviewServer,
  type ViteDevServer,
} from "vite";
import { createChat } from "./api/chat";
export default defineConfig(({ mode }) => {
  const env = {
    ...loadEnv(mode, process.cwd(), ["GROQ_", "UPSTASH_"]),
    ...process.env,
  };
  const mount = (server: PreviewServer | ViteDevServer) => {
    server.middlewares.use("/api/chat", createChat(env));
  };
  return {
    plugins: [
      tailwind(),
      mode === "portable" && viteSingleFile(),
      {
        name: "local-portfolio-chat",
        configureServer: mount,
        configurePreviewServer: mount,
      },
    ],
    build: { outDir: mode === "portable" ? "portable" : "dist" },
  };
});
