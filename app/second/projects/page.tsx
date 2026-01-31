"use client"

import { DETAILS } from "@/details"
import { motion } from "framer-motion"
import { Card } from "@/components/card"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function Projects() {
  return (
    <motion.div
      className="
        min-h-screen w-full
        bg-black
        flex flex-col
        pt-24 pb-[10vh]
      "
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* HEADER */}
      <header className="mb-16 text-center">
        <h1 className="
          text-3xl sm:text-4xl
          font-mono tracking-[0.3em]
          text-[#e5e7eb]
        ">
          PROJECTS
        </h1>
      </header>

      {/* GRID */}
      <div
        className="
          grid grid-cols-2 sm:grid-cols-3
          gap-x-10 gap-y-14
          place-items-center
        "
      >
        {DETAILS.map(project => (
          <motion.div
            key={project.title}
            variants={item}
            whileHover={{ scale: 1.08 }}
            className="flex flex-col items-center gap-4"
          >
            <Card src={project.pic} site={project.title} />

            {/* TITLE */}
            <span
              className="
                text-xs sm:text-sm
                font-mono tracking-wider
                text-[#cfd3d6]/80
                text-center
              "
            >
              {project.title.toUpperCase()}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
