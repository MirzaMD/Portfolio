"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FaUserAstronaut, FaCubes } from "react-icons/fa"
import ThemeToggle from "@/components/ThemeToggle"

const cards = [
  {
    href: "/second/projects",
    icon: FaCubes,
    title: "Projects",
    desc: "RAG pipelines, ML systems, full-stack builds.",
    accent: "var(--cyan)",
  },
  {
    href: "/second/profile",
    icon: FaUserAstronaut,
    title: "Profile",
    desc: "Background, skills, LeetCode, certifications.",
    accent: "var(--amber)",
  },
]

export default function SecondPage() {
  return (
    <main className="min-h-screen w-full flex flex-col">
      <header className="flex items-center justify-between px-6 sm:px-12 py-6">
        <Link href="/" className="eyebrow">
          ← MH
        </Link>
        <ThemeToggle />
      </header>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="grid sm:grid-cols-2 gap-6 w-full max-w-2xl">
          {cards.map((c, i) => (
            <motion.div
              key={c.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={c.href}>
                <div
                  className="
                    group surface rounded-2xl p-8
                    flex flex-col gap-4
                    cursor-pointer transition-all
                    hover:-translate-y-1
                  "
                >
                  <c.icon size={28} style={{ color: c.accent }} />
                  <h2 className="font-display text-2xl">{c.title}</h2>
                  <p className="text-muted text-sm leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
