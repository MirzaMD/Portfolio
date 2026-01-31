"use client"

import { useParams } from "next/navigation"
import { DETAILS } from "@/details"
import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

function slugify(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-")
}

/* ---------- animations ---------- */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }
}

export default function ProjectClicked() {
  const { site } = useParams<{ site: string }>()

  const project = DETAILS.find(
    p => slugify(p.title) === site
  )

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center font-mono text-[#e5e7eb]">
        PROJECT NOT FOUND
      </div>
    )
  }

  return (
    <motion.main
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-black text-[#e5e7eb] px-6 sm:px-20 py-20 font-mono"
    >
      {/* ---------- title ---------- */}
      <motion.h1
        variants={item}
        className="text-4xl sm:text-5xl tracking-tight mb-6"
      >
        {project.title}
      </motion.h1>

      {/* ---------- image ---------- */}
      <motion.div
        variants={item}
        className="max-w-5xl mb-10"
      >
        <img
          src={project.pic}
          alt={project.title}
          className="rounded-xl shadow-[0_20px_60px_rgba(255,255,255,0.08)]"
        />
      </motion.div>

      {/* ---------- description ---------- */}
      <motion.p
        variants={item}
        className="max-w-3xl text-[#cfd3d6]/90 leading-relaxed mb-12"
      >
        {project.description}
      </motion.p>

      {/* ---------- links ---------- */}
      <motion.div
        variants={item}
        className="flex flex-wrap items-center gap-6"
      >
        {/* Live link */}
        {project.live_link && (
          <a
            href={project.live_link}
            target="_blank"
            className="flex items-center gap-2 text-sm px-4 py-2 border border-white/15 rounded-md hover:border-white hover:text-white transition"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        )}

        {/* GitHub repos */}
        {project.github_repos.map((repo, index) => (
          <a
            key={repo}
            href={repo}
            target="_blank"
            className="flex items-center gap-2 text-sm px-4 py-2 border border-white/15 rounded-md hover:border-white hover:text-white transition"
          >
            <FaGithub />
            Repo {project.github_repos.length > 1 ? index + 1 : ""}
          </a>
        ))}
      </motion.div>
    </motion.main>
  )
}
