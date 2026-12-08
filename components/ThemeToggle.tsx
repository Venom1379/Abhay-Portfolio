"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "abhay-portfolio-theme";
const THEME_EVENT = "abhay-theme-change";

interface ThemeToggleProps {
  compact?: boolean;
}

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): "dark" | "light" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getServerSnapshot(): "dark" | "light" {
  return "light";
}

export default function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#14141b] text-white transition-colors hover:border-[#ff0f55]"
      >
        {theme === "dark" ? (
          <Sun className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-[#14141b] px-3.5 py-2 text-xs font-medium text-[#d4d4de] transition-colors duration-200 hover:border-[#ff0f55]"
    >
      <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
      )}
    </button>
  );
}
