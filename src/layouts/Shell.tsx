import Assistant from "../components/Assistant";
import { useEffect, useState, Suspense } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useOutlet,
  ScrollRestoration,
} from "react-router-dom";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Command,
  ArrowUp,
  Terminal,
  FileText,
} from "lucide-react";
import {
  nav,
  route,
  projects,
  projectRoute,
  jobs,
  jobRoute,
  github,
  linkedin,
} from "../data/profile";
import { Commands } from "../context/actions";
import { Palette } from "../components/Console";
import { Social } from "../components/Common";
import { download } from "../utilities/actions";
import { useTheme } from "../hooks/useTheme";
import { useSlide, slides } from "../hooks/useSlide";
import { useReveals } from "../hooks/useReveals";
export default function Shell() {
  useReveals();
  const slide = useSlide();
  const { pathname } = useLocation(),
    navigate = useNavigate(),
    outlet = useOutlet(),
    { light, toggle } = useTheme(),
    { scrollYProgress } = useScroll();
  const [menu, setMenu] = useState(false),
    [show, setShow] = useState(false);
  const pages = [...nav, "Resume"]
    .map((n) => ({ label: n, path: route(n) }))
    .concat(
      projects.map((p, i) => ({ label: p.title, path: projectRoute(i) })),
      jobs.map((j, i) => ({
        label: j.title + " internship",
        path: jobRoute(i),
      })),
    );
  const current = pages.find(
    (p) =>
      p.path === pathname.toLowerCase().replace(/\/$/, "") ||
      p.path === pathname,
  );
  const parent = pathname.split("/")[1],
    idx = nav.findIndex((n) => route(n) === (parent ? "/" + parent : "/"));
  const actions = [
    ...pages.map((p) => ({ label: p.label, run: () => navigate(p.path) })),
    { label: "Toggle theme", run: toggle },
    { label: "Download résumé", run: download },
    {
      label: "GitHub",
      run: () => window.open(github, "_blank", "noopener,noreferrer"),
    },
    {
      label: "LinkedIn",
      run: () => window.open(linkedin, "_blank", "noopener,noreferrer"),
    },
  ];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setShow((v) => !v);
        setMenu(false);
      }
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    setMenu(false);
    const label = current?.label || "Page not found";
    document.title =
      (label === "Home" ? "Software & AI Developer" : label) + " | Prajin M";
    const desc =
      projects.find((p) => p.title === label)?.solution ||
      (
        {
          Home: "Software & AI Developer. I build scalable software, intelligent AI-powered applications, and reliable backend systems that transform ideas into real-world solutions.",
          About: "From MERN projects to enterprise CRM development",
          Experience: "Software internships at Zenvlo CRM and BlueKode Academy",
          Projects: "SaaS applications and AI developer tools",
          Skills: "Technologies and their uses across my work",
          Lab: "Interactive terminal, architecture and REST playground",
          Education:
            "Computer science at Government College of Technology, Coimbatore",
          Resume: "Preview and download my software developer résumé",
          Contact: "Discuss software development opportunities",
        } as Record<string, string>
      )[label] ||
      label + " • Software development";
    document
      .querySelectorAll(
        'meta[name=description],meta[property="og:description"]',
      )
      .forEach((m) => m.setAttribute("content", desc + " — Prajin M"));
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
  }, [pathname, current?.label]);
  return (
    <Commands.Provider value={{ actions, open: () => setShow(true) }}>
      <ScrollRestoration />
      <header>
        <div className="wrap top">
          <Link to="/" className="logo" aria-label="Prajin home">
            <Terminal />
            Prajin<b>.</b>
          </Link>
          <nav className={menu ? "shown" : ""}>
            {nav.map((n) => (
              <NavLink
                key={n}
                end={n === "Home"}
                to={route(n)}
                onClick={() => setMenu(false)}
              >
                {({ isActive }) => (
                  <>
                    {n}
                    {isActive && <motion.i layoutId="indicator" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              className="icon"
              aria-label="Command palette"
              title="Ctrl / Cmd + K"
              onClick={() => {
                setMenu(false);
                setShow(true);
              }}
            >
              <Command />
            </button>
            <button className="icon" aria-label="Toggle theme" onClick={toggle}>
              {light ? <Moon /> : <Sun />}
            </button>
            <Link className="btn compact" to="/resume">
              <FileText /> Resume
            </Link>
            <button
              className="icon mobile"
              aria-expanded={menu}
              aria-label="Menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <div className="slideFrame">
        <AnimatePresence mode="wait" initial={true} custom={slide}>
          <motion.main
            key={pathname}
            data-path={pathname}
            custom={slide}
            variants={slides}
            initial="enter"
            animate="visible"
            exit="exit"
          >
            <div className={pathname === "/" ? "" : "wrap page"}>
              {current && pathname.split("/").length > 2 && idx >= 0 && (
                <div className="crumb">
                  <Link to="/">Home</Link> /{" "}
                  <Link to={route(nav[idx])}>{nav[idx]}</Link> / {current.label}
                </div>
              )}
              <Suspense fallback={<p role="status">Loading…</p>}>
                {outlet}
              </Suspense>
            </div>
          </motion.main>
        </AnimatePresence>
      </div>
      <footer>
        <div className="wrap flex flex-wrap justify-between gap-5 items-center">
          <Link to={route(nav[(idx + nav.length - 1) % nav.length])}>
            ← {nav[(idx + nav.length - 1) % nav.length]}
          </Link>
          <div className="signature">
            <strong>Prajin M</strong>
            <span>Software &amp; AI Developer</span>
          </div>
          <Social />
          <Link to={route(nav[(idx + 1) % nav.length])}>
            {nav[(idx + 1) % nav.length]} →
          </Link>
          <button aria-label="Back to top" onClick={() => scrollTo(0, 0)}>
            <ArrowUp />
          </button>
        </div>
      </footer>
      <Assistant />
      <AnimatePresence>
        {show && <Palette actions={actions} close={() => setShow(false)} />}
      </AnimatePresence>
    </Commands.Provider>
  );
}
