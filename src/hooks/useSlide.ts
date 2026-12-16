import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { nav, route } from "../data/profile";

type Slide = { direction: number; detail: boolean; reduced: boolean };
const rank = (path: string) =>
  [...nav, "Resume"].findIndex((n) => route(n) === "/" + path.split("/")[1]);
export function useSlide() {
  const { pathname, state } = useLocation();
  const action = useNavigationType();
  const index = Number(window.history.state?.idx ?? 0);
  const last = useRef({ pathname, index });
  const old = last.current;
  useLayoutEffect(() => {
    last.current = { pathname, index };
  }, [pathname, index]);
  const detail = pathname.startsWith("/projects/");
  const leaving = old.pathname.startsWith("/projects/");
  const direction =
    action === "POP" && index !== old.index
      ? Math.sign(index - old.index)
      : state?.step === -1 || (leaving && pathname === "/projects")
        ? -1
        : detail && leaving
          ? 1
          : rank(pathname) < rank(old.pathname)
            ? -1
            : 1;
  return {
    direction,
    detail: detail || leaving,
    reduced: !!useReducedMotion(),
  };
}
const ease = [0.22, 0.75, 0.25, 1] as const;
export const slides = {
  enter: ({ direction, detail, reduced }: Slide) => ({
    x: reduced ? 0 : direction * Math.min(innerWidth * 0.16, 175),
    opacity: reduced ? 1 : 0.32,
    scale: detail && !reduced ? 0.978 : 1,
  }),
  visible: ({ reduced }: Slide) => ({
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: reduced ? 0 : 0.26, ease },
  }),
  exit: ({ direction, detail, reduced }: Slide) => ({
    x: reduced ? 0 : -direction * Math.min(innerWidth * 0.095, 104),
    opacity: reduced ? 1 : 0.25,
    scale: detail && !reduced ? 0.985 : 1,
    transition: { duration: reduced ? 0 : 0.15, ease },
  }),
};
