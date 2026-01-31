"use client"
import { motion, useAnimation } from "framer-motion"
import { FaBaseball } from "react-icons/fa6"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const controls = useAnimation()
  const targetRef = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (!started) return

    const vw = window.innerWidth
    const vh = window.innerHeight

    const ballSize = vw < 640 ? 40 : 64
    const margin = 16
    const maxX = vw / 2 - ballSize / 2 - margin

    async function run() {
      // Zigzag ascent (viewport-safe)
      await controls.start({
        x: [0, maxX, -maxX, maxX * 0.6, -maxX * 0.6, 0],
        y: [
          0,
          -vh * 0.18,
          -vh * 0.35,
          -vh * 0.52,
          -vh * 0.68
        ],
        rotateZ: 360,
        transition: {
          duration: 3.2,
          ease: "easeInOut"
        }
      })

      // Dock into START
      if (targetRef.current) {
        const rect = targetRef.current.getBoundingClientRect()

        const targetX =
          rect.left + rect.width / 2 - vw / 2

        const targetY =
          rect.top + rect.height / 2 - vh

        await controls.start({
          x: targetX,
          y: targetY,
          scale: 0.9,
          transition: {
            duration: 0.9,
            ease: "easeOut"
          }
        })

        setTimeout(() => {
          router.push("/second")
        }, 100)
      }
    }

    run()
  }, [started, controls, router])

  return (
    <div className="
      relative min-h-screen w-screen overflow-hidden
      bg-[black]
    ">

      {/* START TARGET */}
      <div
        ref={targetRef}
        className="
          absolute top-12 left-1/2 -translate-x-1/2
          px-16 py-6
          text-4xl sm:text-7xl font-mono tracking-widest
          text-[#e5e7eb]
          border border-[#cfd3d6]/40
          shadow-[0_0_40px_rgba(229,231,235,0.25)]
          backdrop-blur-md
        "
      >
        START
      </div>

      {/* CENTERED INSTRUCTION */}
      {!started && (
        <div className="
          absolute inset-0 flex items-center justify-center
          pointer-events-none
        ">
          <span className="
            text-sm sm:text-base
            font-mono tracking-[0.35em]
            text-[#cfd3d6]/70
          ">
            CLICK THE BALL
          </span>
        </div>
      )}

      {/* BALL */}
      <motion.div
        animate={controls}
        initial={{ x: 0, y: 0 }}
        onClick={() => setStarted(true)}
        className="
          absolute bottom-10 left-1/2 -translate-x-1/2
          cursor-pointer
        "
      >
        <div className="
          relative rounded-full p-3
          bg-linear-to-br
          from-[#ffffff]/30 via-[#d1d5db]/20 to-[#9ca3af]/30
          shadow-[0_0_35px_rgba(229,231,235,0.55)]
        ">
          <FaBaseball className="
            text-6xl sm:text-8xl
            text-[#e5e7eb]
          " />
        </div>
      </motion.div>

    </div>
  )
}
