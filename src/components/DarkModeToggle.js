import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  // Pick saved theme or system preference on first load
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved; // "light" | "dark"
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    const root = document.documentElement; // <html>
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded-full px-3 py-2 text-sm font-medium transition-colors 
                 border border-pink-500 text-purple-600 bg-white/80 hover:bg-purple-100
                 dark:bg-gray-800 dark:border-pink-400 dark:text-pink-400 dark:hover:bg-gray-700"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? "Light" : " Dark"}
    </button>
  );
}
