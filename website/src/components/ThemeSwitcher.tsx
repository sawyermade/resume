"use client";

import { useEffect, useState } from "react";

type Theme = "terminal" | "clean";
const THEMES: { id: Theme; label: string }[] = [
  { id: "terminal", label: "Terminal" },
  { id: "clean", label: "Clean" },
];

// Switches between the two looks. The choice is saved, and layout.tsx applies it before paint.
export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>("terminal");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "clean" ? "clean" : "terminal");
  }, []);

  function choose(next: Theme) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <div role="radiogroup" aria-label="Site look" className="flex rounded-theme border border-border p-0.5 font-mono text-xs">
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          onClick={() => choose(t.id)}
          className={`rounded-theme px-2.5 py-1 transition-colors ${
            theme === t.id ? "bg-accent text-on-accent" : "text-muted hover:text-text"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
