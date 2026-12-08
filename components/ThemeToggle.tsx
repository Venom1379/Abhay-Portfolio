"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

interface ThemeToggleProps {
  compact?: boolean;
}

const emptySubscribe = () => () => {};

export default function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        title={`Switch to ${isDark ? "light" : "dark"} mode`}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#14141b] text-white transition-colors hover:border-[#ff0f55]"
      >
        {isDark ? (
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
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-[#14141b] px-3.5 py-2 text-xs font-medium text-[#d4d4de] transition-colors duration-200 hover:border-[#ff0f55]"
    >
      <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
      {isDark ? (
        <Sun className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
      )}
    </button>
  );
}
