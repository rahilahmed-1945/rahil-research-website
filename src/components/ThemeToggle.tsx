"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle colour theme"
      title="Toggle colour theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-muted transition-colors hover:bg-line/60 hover:text-fg"
    >
      <Sun className="hidden h-[17px] w-[17px] dark:block" strokeWidth={1.6} aria-hidden />
      <Moon className="h-[17px] w-[17px] dark:hidden" strokeWidth={1.6} aria-hidden />
    </button>
  );
}
