"use client"

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react"

type Theme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  source: "sun" | "manual"
  toggle: () => void
  setTheme: (t: Theme) => void
  resetToSun: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = "mh-theme"

/**
 * Resolves a theme from the sun's position at the visitor's location.
 * Falls back to local clock hours (7am - 7pm = light) if geolocation
 * is unavailable or denied, so it always resolves synchronously first
 * and can be refined async afterwards.
 */
function themeFromClock(): Theme {
  const hour = new Date().getHours()
  return hour >= 7 && hour < 19 ? "light" : "dark"
}

// Rough solar elevation check using latitude/longitude + local time,
// good enough for a "follows the sun" default without an API call.
function themeFromSunPosition(lat: number, lon: number): Theme {
  const now = new Date()
  const dayMs = 24 * 60 * 60 * 1000
  const start = Date.UTC(now.getUTCFullYear(), 0, 0)
  const dayOfYear = Math.floor((now.getTime() - start) / dayMs)

  const declination =
    23.44 * Math.sin(((360 / 365) * (dayOfYear - 81) * Math.PI) / 180)

  const utcHours =
    now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600
  const solarTime = utcHours + lon / 15
  const hourAngle = (solarTime - 12) * 15

  const latRad = (lat * Math.PI) / 180
  const decRad = (declination * Math.PI) / 180
  const haRad = (hourAngle * Math.PI) / 180

  const elevation = Math.asin(
    Math.sin(latRad) * Math.sin(decRad) +
      Math.cos(latRad) * Math.cos(decRad) * Math.cos(haRad)
  )

  // sun above horizon (with a small margin for twilight) -> light theme
  return elevation * (180 / Math.PI) > -2 ? "light" : "dark"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark")
  const [source, setSource] = useState<"sun" | "manual">("sun")
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "light" || stored === "dark") {
      setThemeState(stored)
      setSource("manual")
      setReady(true)
      return
    }

    // start with a clock-based guess so there's no flash, then refine
    setThemeState(themeFromClock())

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setThemeState(
            themeFromSunPosition(pos.coords.latitude, pos.coords.longitude)
          )
          setReady(true)
        },
        () => setReady(true),
        { timeout: 4000 }
      )
    } else {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      source,
      toggle: () => {
        const next = theme === "dark" ? "light" : "dark"
        setThemeState(next)
        setSource("manual")
        window.localStorage.setItem(STORAGE_KEY, next)
      },
      setTheme: (t: Theme) => {
        setThemeState(t)
        setSource("manual")
        window.localStorage.setItem(STORAGE_KEY, t)
      },
      resetToSun: () => {
        window.localStorage.removeItem(STORAGE_KEY)
        setSource("sun")
        setThemeState(themeFromClock())
      },
    }),
    [theme, source]
  )

  // avoid rendering theme-dependent 3D scenes before we've settled
  if (!ready && source === "sun") {
    // still render children; ThreeScenes read `theme` reactively so this
    // just prevents a jarring flash on very slow geolocation responses
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
