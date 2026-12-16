import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { router } from "./routes";
import "./styles/site.css";
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <RouterProvider router={router} />
  </MotionConfig>,
);
