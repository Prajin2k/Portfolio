import { createBrowserRouter, createHashRouter } from "react-router-dom";
import { lazy } from "react";
import Shell from "../layouts/Shell";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
const pages = import.meta.glob<{ default: React.ComponentType }>(
  "../pages/*.tsx",
);
function page(name: string) {
  const Page = lazy(pages["../pages/" + name + ".tsx"]);
  return <Page />;
}
const create =
  location.protocol === "file:" ? createHashRouter : createBrowserRouter;
export const router = create([
  {
    path: "/",
    element: <Shell />,
    errorElement: (
      <main className="wrap page">
        <h1>Page unavailable</h1>
        <a href={location.protocol === "file:" ? location.pathname : "/"}>
          Reload home
        </a>
      </main>
    ),
    children: [
      { index: true, element: <Home /> },
      ...["About", "Articles", "Skills", "Education", "Lab", "Resume", "Contact"].map(
        (n) => ({ path: n.toLowerCase(), element: page(n) }),
      ),
      {
        path: "experience",
        children: [
          { index: true, element: page("Experience") },
          { path: "zenvlo", element: page("Zenvlo") },
          { path: "bluekode", element: page("BlueKode") },
        ],
      },
      {
        path: "projects",
        children: [
          { index: true, element: page("Projects") },
          { path: ":slug", element: page("CaseStudy") },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
