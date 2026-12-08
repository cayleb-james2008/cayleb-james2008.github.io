import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";
export type ThemeMode = "system" | "light" | "dark" | "mocha";

const Ctx = createContext<{
  theme: Theme;
  mode: ThemeMode;
  setTheme: (next: Theme) => void;
  setMode: (next: ThemeMode) => void;
  toggle: () => void;
}>({
  theme: "light",
  mode: "system",
  setTheme: () => {},
  setMode: () => {},
  toggle: () => {},
});
export const useTheme = () => useContext(Ctx);

function readStoredMode(): ThemeMode {
  try {
    const t = localStorage.getItem("theme");
    if (t === "dark" && localStorage.getItem("palette") === "mocha") return "mocha";
    return t === "dark" || t === "light" ? t : "system";
  } catch {
    return "system";
  }
}

function readSystemDark(): boolean {
  try {
    return matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

function syncDom(mode: ThemeMode, resolved: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  if (mode === "mocha") root.setAttribute("data-palette", "mocha");
  else root.removeAttribute("data-palette");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", mode === "system" ? "light dark" : resolved);
}

/** System ("light dark") by default until overridden in Settings; syncs <meta name="color-scheme">, data-theme, localStorage ("theme"), and cross-tab storage/system changes. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readStoredMode);
  const [systemDark, setSystemDark] = useState<boolean>(readSystemDark);
  const theme: Theme = mode === "system" ? (systemDark ? "dark" : "light") : mode === "mocha" ? "dark" : mode;

  useEffect(() => {
    syncDom(mode, theme);
  }, [mode, theme]);

  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onScheme = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "theme" || e.key === "palette" || e.key === null) {
        setModeState(readStoredMode());
        setSystemDark(readSystemDark());
      }
    };
    mq.addEventListener("change", onScheme);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onScheme);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Switching theme cross-fades the page with a view transition; under reduced motion (or without the API) it swaps immediately.
  const setMode = (next: ThemeMode) => {
    const nextResolved: Theme = next === "system" ? (readSystemDark() ? "dark" : "light") : next === "mocha" ? "dark" : next;
    if (next === mode) return;
    const swap = () => {
      try {
        if (next === "system") localStorage.removeItem("theme");
        else localStorage.setItem("theme", nextResolved);
        if (next === "mocha") localStorage.setItem("palette", "mocha");
        else localStorage.removeItem("palette");
      } catch { /* private mode: the choice is just not remembered */ }
      syncDom(next, nextResolved);
      setModeState(next);
    };
    const start = (document as Document & { startViewTransition?: (cb: () => void) => unknown }).startViewTransition;
    if (start && !matchMedia("(prefers-reduced-motion: reduce)").matches) start.call(document, () => flushSync(swap));
    else swap();
  };

  const setTheme = (next: Theme) => setMode(next);
  const toggle = () => setMode(theme === "dark" ? "light" : "dark");
  return <Ctx.Provider value={{ theme, mode, setTheme, setMode, toggle }}>{children}</Ctx.Provider>;
}
