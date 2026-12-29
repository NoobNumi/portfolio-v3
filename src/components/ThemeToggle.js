"use client";
import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./Icons";
import { cx, iconBtn } from "./ui";

// Page colours in light and dark, for the phone browser's bar.
const BAR = { light: "#ececee", dark: "#0d0d0f" };

function applyTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? BAR.dark : BAR.light;
}

// Switches between light and dark mode. The page starts in the visitor's
// system setting (see the script in layout.js); a click overrides it and is
// remembered on this device.
export default function ThemeToggle({ className }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setDark(root.classList.contains("dark"));
    // Follow the system setting while the visitor hasn't picked one.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = (e) => {
      if (localStorage.getItem("theme")) return;
      applyTheme(e.matches);
      setDark(e.matches);
    };
    media.addEventListener("change", onSystem);
    return () => media.removeEventListener("change", onSystem);
  }, []);

  const toggle = () => {
    const next = !dark;
    applyTheme(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  };

  return (
    <button
      type="button"
      className={cx(iconBtn, "theme-toggle cursor-pointer text-ink", className)}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      {/* CSS picks the icon, so it is right from the first paint */}
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  );
}
