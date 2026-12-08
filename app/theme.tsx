"use client";

import { useEffect, useState } from "react";

const KEY = "ab-theme";

export function ThemeControl() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    let t: "light" | "dark" = "light";
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "dark" || saved === "light") t = saved;
      else if (window.matchMedia("(prefers-color-scheme: dark)").matches) t = "dark";
    } catch {}
    setTheme(t);
    document.documentElement.dataset.theme = t;
  }, []);

  const apply = (t: "light" | "dark") => {
    setTheme(t);
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(KEY, t); } catch {}
  };

  const dark = theme === "dark";

  return (
    <div className="theme" role="group" aria-label="Colour theme">
      <button
        type="button"
        className="theme-btn"
        aria-pressed={dark}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        title={dark ? "Light" : "Dark"}
        onClick={() => apply(dark ? "light" : "dark")}
      >
        <svg className="ico-sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
          </g>
        </svg>
        <svg className="ico-moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.4A8.6 8.6 0 1 1 9.6 4a6.9 6.9 0 0 0 10.4 10.4Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
