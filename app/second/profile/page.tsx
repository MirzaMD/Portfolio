"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si"

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function Profile() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="
        min-h-screen w-full
        bg-black text-[#e5e7eb]
        px-6 sm:px-16
        pt-28 pb-32
        relative overflow-hidden
      "
    >
      {/* ASTRONOMICAL BACKDROP */}
      <div className="
        absolute inset-0
        bg-[radial-gradient(circle_at_30%_20%,rgba(229,231,235,0.08),transparent_40%)]
        pointer-events-none
      " />
      <div className="
        absolute inset-0
        bg-[radial-gradient(circle_at_70%_80%,rgba(229,231,235,0.06),transparent_45%)]
        pointer-events-none
      " />

      {/* HERO */}
      <motion.section
        variants={fadeUp}
        className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-12 items-center"
      >
        {/* IMAGE */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="
            relative
            rounded-full
            shadow-[0_0_80px_rgba(229,231,235,0.25)]
          "
        >
          <Image
            src="/images/me.jpeg"
            alt="Mirza Hussain"
            width={220}
            height={220}
            className="rounded-full object-cover"
            priority
          />
        </motion.div>

        {/* INTRO */}
        <div className="text-center sm:text-left">
          <h1 className="
            text-3xl sm:text-4xl
            font-mono tracking-widest
          ">
            MIRZA HUSSAIN
          </h1>

          <p className="
            mt-4 max-w-xl
            text-[#cfd3d6]/85
            leading-relaxed
          ">
            Hi, I'm Mirza — a student deeply fascinated by software engineering,
            with a strong inclination towards full-stack development and
            machine learning systems.
          </p>

          {/* LINKS */}
          <div className="flex gap-6 mt-6 justify-center sm:justify-start">
            <a
              href="https://github.com/MirzaMD"
              target="_blank"
              className="hover:text-white transition"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://leetcode.com/u/mirzamd/"
              target="_blank"
              className="hover:text-white transition"
            >
              <SiLeetcode size={22} />
            </a>

            <a
              href="/second/projects"
              className="hover:text-white transition"
            >
              <FaCode size={22} />
            </a>
          </div>
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section
        variants={fadeUp}
        className="max-w-4xl mx-auto mt-28"
        >
        <h2 className="
            text-xl font-mono
            tracking-[0.25em]
            mb-6
        ">
            ABOUT
        </h2>

        <p className="
            text-[#cfd3d6]/85
            leading-relaxed
        ">
            I have strong full-stack development experience working across modern
            web stacks including Next.js, React, Node.js, FastAPI, and Docker. I am
            comfortable designing end-to-end systems, integrating APIs, managing
            databases such as MongoDB and PostgreSQL, and maintaining clean,
            scalable architectures.
        </p>

        <p className="
            mt-4 text-[#cfd3d6]/85
            leading-relaxed
        ">
            On the machine learning side, I work extensively with PyTorch,
            scikit-learn, Pandas, NumPy, and Matplotlib. I have a solid theoretical
            understanding of how models function internally and am capable of
            implementing core algorithms from scratch. I am particularly strong in
            model evaluation, performance analysis, and building reliable ML
            pipelines that translate well into real-world applications.
        </p>
        </motion.section>


      {/* SKILLS */}
      <motion.section
        variants={fadeUp}
        className="max-w-4xl mx-auto mt-24"
      >
        <h2 className="
          text-xl font-mono
          tracking-[0.25em]
          mb-8
        ">
          STACK
        </h2>

        <div className="
          grid grid-cols-2 sm:grid-cols-3 gap-y-4
          text-[#cfd3d6]/85
          font-mono text-sm cursor-crosshair
        ">
          {[
            "Next.js / React",
            "Node.js / Express",
            "MongoDB / SQL / Postgresql",
            "FastAPI",
            "Docker",
            "TypeScript",
            "Java / C++",
            "PyTorch",
            "Cloud Deployment",
          ].map(skill => (
            <motion.div
              key={skill}
              whileHover={{ x: 6 }}
              className="transition"
            >
              → {skill}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* LEETCODE */}
      <motion.section
        variants={fadeUp}
        className="max-w-4xl mx-auto mt-24"
      >
        <h2 className="
          text-xl font-mono
          tracking-[0.25em]
          mb-6
        ">
          LEETCODE
        </h2>

        <p className="text-[#cfd3d6]/85">
          I actively solve algorithmic problems to strengthen data structures,
          problem-solving patterns, and system-level thinking.
        </p>

        <a
          href="https://leetcode.com/u/mirzamd/"
          target="_blank"
          className="
            inline-flex items-center gap-3
            mt-6 px-6 py-3
            border border-[#cfd3d6]/40
            hover:bg-white/5
            transition
            font-mono tracking-wider
          "
        >
          <SiLeetcode />
          VIEW PROFILE
        </a>
      </motion.section>

       {/* LEETCODE */}
      <motion.section
        variants={fadeUp}
        className="max-w-4xl mx-auto mt-24"
      >
        <h2 className="
          text-xl font-mono
          tracking-[0.25em]
          mb-6
        ">
          Linkedin
        </h2>

        <p className="text-[#cfd3d6]/85">
          This is my LinkedIn profile, where I highlight my projects, 
          skills, and professional progress. Feel free to connect or reach out.
        </p>

        <a
          href="https://www.linkedin.com/in/mirza-hussain-091358344/"
          target="_blank"
          className="
            inline-flex items-center gap-3
            mt-6 px-6 py-3
            border border-[#cfd3d6]/40
            hover:bg-white/5
            transition
            font-mono tracking-wider
          "
        >
          <SiLeetcode />
          VIEW PROFILE
        </a>
      </motion.section>

    </motion.div>
  )
}
