"use client"

import { useTheme } from "@/lib/theme"
import { FiSun, FiMoon } from "react-icons/fi"

export default function ThemeToggle() {
  const { theme, toggle, source } = useTheme()

  return (
    <button
      onClick={toggle}
      title={
        source === "sun"
          ? "Following the sun — click to override"
          : "Manual override — click to switch"
      }
      className="
        relative flex items-center justify-center
        h-9 w-9 rounded-full surface
        text-muted hover:text-[var(--ink)]
        transition-colors cursor-pointer
      "
      aria-label="Toggle color theme"
    >
      {theme === "dark" ? <FiMoon size={15} /> : <FiSun size={15} />}
      {source === "sun" && (
        <span
          className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full"
          style={{ background: "var(--amber)" }}
        />
      )}
    </button>
  )
}
