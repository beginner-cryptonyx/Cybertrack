import { useEffect, useState } from "react";

export type Theme = "base" | "crimson" | "emerald" | "astral" | "ocean" | "sun";

export type Mode = "light" | "dark";

export default function useTheme() {
  const [theme, setTheme] = useState<Theme>("base");
  const [mode, setMode] = useState<Mode>("dark");

//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme") as Theme | null;
//     const savedMode = localStorage.getItem("mode") as Mode | null;

//     if (savedTheme) setTheme(savedTheme);
//     if (savedMode) setMode(savedMode);
//   }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    localStorage.setItem("mode", mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((current) => (current === "dark" ? "light" : "dark"));
  };

  return {
    theme,
    mode,
    setTheme,
    setMode,
    toggleMode,
  };
}
