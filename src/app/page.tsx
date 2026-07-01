"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion } from "framer-motion"
import { GRAPH_NODES } from "@/details"
import ThemeToggle from "@/components/ThemeToggle"
import { FiArrowRight } from "react-icons/fi"

// Three.js scene is client-only and fairly heavy — load it lazily,
// no SSR, with a quiet placeholder while it initializes.
const VectorGraph = dynamic(() => import("@/components/VectorGraph"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center">
      <span className="eyebrow">initializing vector space…</span>
    </div>
  ),
})

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 sm:px-12 py-6">
        <span className="eyebrow">Mirza Hussain</span>
        <ThemeToggle />
      </header>

      <div className="relative h-screen w-full grid sm:grid-cols-2">
        {/* TEXT SIDE */}
        <div className="relative z-10 flex flex-col justify-center px-6 sm:px-14 py-32 sm:py-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5"
          >
            AI / ML &amp; Full-Stack Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-tight"
          >
            I build systems
            <br />
            that <span style={{ color: "var(--amber)" }}>retrieve</span>,
            <br />
            reason, and{" "}
            <span style={{ color: "var(--cyan)" }}>respond</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-6 max-w-md text-muted leading-relaxed"
          >
            Mirza Hussain — designing RAG pipelines, LLM agents, and
            production ML systems, backed by a full-stack engineering
            foundation. The graph on the right is live: every node is a
            project, connected the same way a retriever pulls context
            around a query.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-10 flex items-center gap-4"
          >
            <Link
              href="/second"
              className="
                inline-flex items-center gap-2
                px-5 py-3 rounded-full
                font-data text-sm tracking-wide
                surface hover:border-[var(--amber)]
                transition-colors
              "
            >
              Enter portfolio <FiArrowRight />
            </Link>
            <span className="eyebrow hidden sm:inline">
              or click a node →
            </span>
          </motion.div>
        </div>

        {/* GRAPH SIDE */}
        <div className="relative h-[55vh] sm:h-full">
          <VectorGraph nodes={GRAPH_NODES} />
        </div>
      </div>
    </main>
  )
}
