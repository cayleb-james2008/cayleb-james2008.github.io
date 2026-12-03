import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";
export type ThemeMode = "system" | "light" | "dark";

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
  document.documentElement.setAttribute("data-theme", resolved);
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", mode === "system" ? "light dark" : mode);
}

/** System ("light dark") by default until overridden in Settings; syncs <meta name="color-scheme">, data-theme, localStorage ("theme"), and cross-tab storage/system changes. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readStoredMode);
  const [systemDark, setSystemDark] = useState<boolean>(readSystemDark);
  const theme: Theme = mode === "system" ? (systemDark ? "dark" : "light") : mode;

  useEffect(() => {
    syncDom(mode, theme);
  }, [mode, theme]);

  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onScheme = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "theme" || e.key === null) {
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
    const nextResolved: Theme = next === "system" ? (readSystemDark() ? "dark" : "light") : next;
    if (next === mode && nextResolved === theme) return;
    const swap = () => {
      try {
        if (next === "system") localStorage.removeItem("theme");
        else localStorage.setItem("theme", next);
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
