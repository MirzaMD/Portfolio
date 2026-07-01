"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FiArrowUpRight } from "react-icons/fi"
import { DETAILS, slugify } from "@/details"
import ThemeToggle from "@/components/ThemeToggle"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen w-full px-6 sm:px-14 pt-8 pb-28">
      <header className="flex items-center justify-between py-6">
        <Link href="/second" className="eyebrow">← BACK</Link>
        <ThemeToggle />
      </header>

      <div className="max-w-5xl mx-auto pt-10">
        <p className="eyebrow mb-3">Selected work</p>
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight mb-14">
          Projects
        </h1>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid sm:grid-cols-2 gap-5"
        >
          {DETAILS.map((p) => (
            <motion.div key={p.title} variants={fadeUp}>
              <Link href={`/second/projects/${slugify(p.title)}`}>
                <div className="surface rounded-2xl p-6 h-full flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform cursor-pointer">
                  <div>
                    <p
                      className="eyebrow mb-3"
                      style={{ color: "var(--cyan)" }}
                    >
                      {p.tag}
                    </p>
                    <h2 className="font-display text-xl mb-3">{p.title}</h2>
                    <p className="text-muted text-sm leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {p.stack.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="font-data text-[11px] px-2 py-1 rounded-full border border-[var(--line)] text-muted"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <FiArrowUpRight
                      style={{ color: "var(--amber)" }}
                      size={18}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  )
}
