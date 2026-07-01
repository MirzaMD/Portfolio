"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaFileAlt } from "react-icons/fa"
import { SiHackerrank } from "react-icons/si"
import ThemeToggle from "@/components/ThemeToggle"
import LeetCodeStats from "@/components/LeetCodeStats"
import CertificatesSection from "@/components/CertificatesSection"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
}

const STACK = [
  "Python", "TypeScript", "JavaScript", "C++ / Java",
  "Next.js / React", "FastAPI", "Node.js / Express",
  "PyTorch", "Scikit-learn", "Pandas / NumPy",
  "PostgreSQL / pgvector", "MongoDB", "Docker", "AWS (EC2, S3)",
]

export default function Profile() {
  return (
    <motion.main
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen w-full px-6 sm:px-14 pt-8 pb-28"
    >
      <header className="flex items-center justify-between py-6">
        <Link href="/second" className="eyebrow">← BACK</Link>
        <ThemeToggle />
      </header>

      {/* HERO */}
      <motion.section
        variants={fadeUp}
        className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-10 items-center sm:items-start pt-10"
      >
        <div
          className="relative shrink-0 rounded-full overflow-hidden glow-amber"
          style={{ width: 140, height: 140 }}
        >
          <Image
            src="/images/Mirza.jpeg"
            alt="Mirza Hussain"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="text-center sm:text-left">
          <p className="eyebrow mb-3">AI / ML &amp; Full-Stack Engineer</p>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            Mirza Hussain
          </h1>
          <p className="mt-4 max-w-xl text-muted leading-relaxed">
            I design and ship AI systems end to end — from RAG pipelines and
            LLM-powered agents to the full-stack products that put them in
            front of people. Currently exploring how retrieval, evaluation,
            and production engineering fit together in practice.
          </p>

          <div className="flex gap-5 mt-6 justify-center sm:justify-start">
            <a href="https://github.com/MirzaMD" target="_blank" className="hover:text-[var(--amber)] transition-colors">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mirza-hussain-/" target="_blank" className="hover:text-[var(--amber)] transition-colors">
              <FaLinkedin size={20} />
            </a>
            <a href="https://www.hackerrank.com/profile/mohammedhussai28" target="_blank" className="hover:text-[var(--amber)] transition-colors">
              <SiHackerrank size={20} />
            </a>
            <a href="/resume/resume.pdf" target="_blank" download className="hover:text-[var(--amber)] transition-colors">
              <FaFileAlt size={20} />
            </a>
          </div>
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section variants={fadeUp} className="max-w-4xl mx-auto mt-24">
        <h2 className="eyebrow mb-6">About</h2>
        <p className="text-[var(--ink)]/90 leading-relaxed">
          Full-stack engineering background across Next.js, React, Node.js,
          FastAPI, and Docker — comfortable designing end-to-end systems,
          integrating APIs, and managing databases like PostgreSQL and
          MongoDB with clean, scalable architecture.
        </p>
        <p className="mt-4 text-[var(--ink)]/90 leading-relaxed">
          On the ML side: PyTorch, Scikit-learn, Pandas, and NumPy, with a
          solid theoretical grounding in how models actually work — strong
          in model evaluation, performance analysis, and building ML
          pipelines that hold up outside a notebook. Most recently, that's
          extended into RAG architectures and vector search with pgvector.
        </p>
      </motion.section>

      {/* STACK */}
      <motion.section variants={fadeUp} className="max-w-4xl mx-auto mt-20">
        <h2 className="eyebrow mb-6">Stack</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 font-data text-sm">
          {STACK.map((s) => (
            <motion.div key={s} whileHover={{ x: 6 }} className="text-muted">
              <span style={{ color: "var(--cyan)" }}>→</span> {s}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* LEETCODE */}
      <motion.section variants={fadeUp} className="max-w-4xl mx-auto mt-20">
        <h2 className="eyebrow mb-6">Problem Solving</h2>
        <LeetCodeStats />
      </motion.section>

      {/* CERTIFICATES */}
      <motion.section variants={fadeUp} className="max-w-4xl mx-auto mt-20">
        <h2 className="eyebrow mb-6">Certifications</h2>
        <CertificatesSection />
      </motion.section>
    </motion.main>
  )
}