"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeSwitcher() {

  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <button
      onClick={() =>
        setTheme(theme === "dark" ? "light" : "dark")
      }
      className="
        bg-orange-500
        hover:bg-orange-600
        text-white
        px-4
        py-2
        rounded-xl
        transition
      "
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}