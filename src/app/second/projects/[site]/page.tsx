"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"
import { DETAILS, slugify } from "@/details"
import ThemeToggle from "@/components/ThemeToggle"

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function ProjectClicked() {
  const { site } = useParams<{ site: string }>()
  const project = DETAILS.find((p) => slugify(p.title) === site)

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="eyebrow">Project not found</p>
        <Link href="/second/projects" className="text-sm underline">
          Back to projects
        </Link>
      </div>
    )
  }

  return (
    <motion.main
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen px-6 sm:px-14 pt-8 pb-28"
    >
      <header className="flex items-center justify-between py-6">
        <Link href="/second/projects" className="eyebrow">← PROJECTS</Link>
        <ThemeToggle />
      </header>

      <div className="max-w-3xl mx-auto pt-10">
        <motion.p
          variants={item}
          className="eyebrow mb-4"
          style={{ color: "var(--cyan)" }}
        >
          {project.tag}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-3xl sm:text-5xl tracking-tight mb-8"
        >
          {project.title}
        </motion.h1>

        <motion.p
          variants={item}
          className="text-[var(--ink)]/90 leading-relaxed mb-10 max-w-2xl"
        >
          {project.description}
        </motion.p>

        <motion.ul variants={item} className="space-y-3 mb-10">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-muted leading-relaxed">
              <span style={{ color: "var(--amber)" }}>—</span>
              {h}
            </li>
          ))}
        </motion.ul>

        <motion.div variants={item} className="flex flex-wrap gap-2 mb-12">
          {project.stack.map((s) => (
            <span
              key={s}
              className="font-data text-xs px-3 py-1.5 rounded-full border border-[var(--line)] text-muted"
            >
              {s}
            </span>
          ))}
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap items-center gap-4">
          {project.live_link && (
            <a
              href={project.live_link}
              target="_blank"
              className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-full surface hover:border-[var(--amber)] transition-colors"
            >
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
          {project.github_repos.map((repo, index) => (
            <a
              key={repo}
              href={repo}
              target="_blank"
              className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-full surface hover:border-[var(--amber)] transition-colors"
            >
              <FaGithub /> Repo {project.github_repos.length > 1 ? index + 1 : ""}
            </a>
          ))}
        </motion.div>
      </div>
    </motion.main>
  )
}
