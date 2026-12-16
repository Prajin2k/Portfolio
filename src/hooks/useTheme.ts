import { useEffect, useState } from "react";
export function useTheme() {
  const [light, set] = useState(() => {
    try {
      return localStorage.theme === "light";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    try {
      localStorage.theme = light ? "light" : "dark";
    } catch {
      /* restricted storage */
    }
  }, [light]);
  return { light, toggle: () => set((v) => !v) };
}
