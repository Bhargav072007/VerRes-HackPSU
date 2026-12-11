"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { setThemeChoice } from "@/lib/theme";

const subscribe = (update: () => void) => {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

// The header and report settings use the same persisted preference.
export function ThemeToggle({ variant }: { variant?: "margin" }) {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === "dark", () => false);
  return <button type="button" className={variant === "margin" ? "rm-theme-toggle" : "theme-toggle"} title={variant === "margin" ? (dark ? "Switch to light theme" : "Switch to dark theme") : undefined} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setThemeChoice(dark ? "light" : "dark")}>
    {dark ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
    {variant === "margin" && <span>{dark ? "Light" : "Dark"}</span>}
  </button>;
}
