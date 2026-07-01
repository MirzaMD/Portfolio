"use client"

import { useEffect, useState } from "react"
import { SiLeetcode } from "react-icons/si"

type Stats = {
  username: string
  ranking: number | null
  total: number
  easy: number
  medium: number
  hard: number
}

export default function LeetCodeStats() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch("/api/leetcode")
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return
        if (data.error) setError(true)
        else setStats(data)
      })
      .catch(() => !cancelled && setError(true))
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="surface rounded-2xl p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <SiLeetcode style={{ color: "var(--amber)" }} />
          <h3 className="font-display text-lg">LeetCode — Live</h3>
        </div>
        <a
          href="https://leetcode.com/u/mirzamd/"
          target="_blank"
          className="eyebrow hover:text-[var(--ink)] transition-colors"
        >
          view profile →
        </a>
      </div>

      {error && (
        <p className="text-muted text-sm">
          Live stats are unavailable right now — the profile is still
          viewable directly on LeetCode.
        </p>
      )}

      {!stats && !error && (
        <div className="grid grid-cols-4 gap-3 animate-pulse">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-lg bg-white/5" />
          ))}
        </div>
      )}

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-data">
          <Stat label="Solved" value={stats.total} accent="var(--amber)" />
          <Stat label="Easy" value={stats.easy} />
          <Stat label="Medium" value={stats.medium} />
          <Stat label="Hard" value={stats.hard} />
        </div>
      )}

      {stats?.ranking && (
        <p className="mt-5 text-xs text-muted font-data">
          Global rank #{stats.ranking.toLocaleString()}
        </p>
      )}
    </div>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: number
  accent?: string
}) {
  return (
    <div className="rounded-lg border border-[var(--line)] p-4 text-center">
      <div
        className="text-2xl font-semibold"
        style={{ color: accent ?? "var(--ink)" }}
      >
        {value}
      </div>
      <div className="eyebrow mt-1">{label}</div>
    </div>
  )
}
