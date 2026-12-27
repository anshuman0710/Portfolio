"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: (origin?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

type DocWithViewTransition = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const initial: ThemeMode = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    document.documentElement.style.colorScheme = initial;

    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const applyTheme = useCallback((next: ThemeMode) => {
    const root = document.documentElement;
    root.classList.add("theme-transitioning");
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    window.localStorage.setItem("portfolio-theme", next);
    setTheme(next);

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
      transitionTimerRef.current = null;
    }, 560);
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const root = document.documentElement;
      const next: ThemeMode =
        root.getAttribute("data-theme") === "light" ? "dark" : "light";
      const motionOn = root.getAttribute("data-motion") !== "off";
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const doc = document as DocWithViewTransition;

      if (
        motionOn &&
        !prefersReduced &&
        typeof doc.startViewTransition === "function"
      ) {
        const x = origin?.x ?? window.innerWidth * 0.82;
        const y = origin?.y ?? 42;
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );
        root.style.setProperty("--theme-vt-x", `${x}px`);
        root.style.setProperty("--theme-vt-y", `${y}px`);
        root.style.setProperty("--theme-vt-r", `${maxRadius}px`);

        const transition = doc.startViewTransition(() => {
          root.setAttribute("data-theme", next);
          root.style.colorScheme = next;
          window.localStorage.setItem("portfolio-theme", next);
          flushSync(() => {
            setTheme(next);
          });
        });

        transition.finished.catch(() => {});
        return;
      }

      applyTheme(next);
    },
    [applyTheme]
  );

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
