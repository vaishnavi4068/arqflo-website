"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "arqflo-site-theme";
type Theme = "dark" | "light";

/** Dark / Light, as the app's header has it: sets the design system's data-ds-theme on <html>, remembered here.
 *  The first paint already has the saved theme (THEME_SCRIPT in app/layout.tsx), so there is no flash. */
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-ds-theme") === "light" ? "light" : "dark");
  }, []);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const flip = () => {
    document.documentElement.setAttribute("data-ds-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try { window.localStorage.setItem(KEY, next); } catch { /* private mode: this visit only */ }
    setTheme(next);
  };
  return (
    <button type="button" onClick={flip} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}
      className="inline-flex h-ds-height-36 w-ds-height-36 items-center justify-center rounded-ds-full text-ds-text-secondary transition-colors hover:bg-ds-background-paper-elevation-1 hover:text-ds-text-primary">
      {theme === "dark" ? <Sun aria-hidden className="h-ds-icon-xs w-ds-icon-xs" /> : <Moon aria-hidden className="h-ds-icon-xs w-ds-icon-xs" />}
    </button>
  );
}

/** Runs before paint: the saved theme, else dark. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${KEY}");if(t==="light"){document.documentElement.setAttribute("data-ds-theme","light");document.documentElement.classList.remove("dark");}}catch(e){}`;
