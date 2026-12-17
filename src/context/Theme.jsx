import { createContext, useState, useContext, useEffect, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import Cookie from "../util/preferenceCookies.js";


const ThemeContext = createContext(undefined);

const darkQuery = "(prefers-color-scheme: dark)";

// a saved choice wins; otherwise follow the system's light/dark setting
function detectTheme() {
  const saved = Cookie.get("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.(darkQuery).matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(detectTheme);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // keeps up with the system theme while the visitor hasn't picked one
  useEffect(() => {
    const media = window.matchMedia?.(darkQuery);
    if (!media) return;
    const onChange = (e) => {
      if (!Cookie.get("theme")) setTheme(e.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = (newTheme = null) => {
    const updatedTheme = (newTheme === "light" || newTheme === "dark")
        ? newTheme
        : (theme === "light" ? "dark" : "light");

    Cookie.set("theme", updatedTheme);

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(updatedTheme);
      return;
    }

    const source = newTheme?.currentTarget?.parentElement ?? document.activeElement;
    const rect = source.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement;
    root.style.setProperty("--theme-origin", `${x}px ${y}px`);
    root.style.setProperty("--theme-radius", `${radius}px`);
    document.startViewTransition(() => flushSync(() => setTheme(updatedTheme)));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
export function useTheme() {
  return useContext(ThemeContext);
}
