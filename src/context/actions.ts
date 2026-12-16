import { createContext } from "react";
import type { Action } from "../types";
export const Commands = createContext<{ actions: Action[]; open: () => void }>({
  actions: [],
  open: () => {},
});
