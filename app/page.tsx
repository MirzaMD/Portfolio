"use client"
import { motion, useAnimation } from "framer-motion"
import { FaBaseball } from "react-icons/fa6"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const controls = useAnimation()
  const targetRef = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const [scored, setScored] = useState(false)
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
          duration: 2,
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
              duration: 0.5,
              ease: "easeOut"
            }
          })

          // 🔥 trigger goal effect
          setScored(true)
          if ("vibrate" in navigator) {
              navigator.vibrate([80, 30, 120])
            }
          setTimeout(() => {
            router.push("/second")
          }, 200)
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
  className="absolute top-16 left-1/2 -translate-x-1/2"
  style={{ perspective: "900px" }}
>
  <div className="relative bottom-10 w-[150] sm:w-[300] h-[80] sm:h-[120]">

    {/* NET */}
    <div
      className="absolute inset-0 transition-all duration-300"
      style={{
        transform: "rotateX(65deg) translateZ(-40px)",
        transformOrigin: "top",
        backgroundImage: `
          linear-gradient(${scored ? "rgba(255,115,0,0.7)" : "rgba(255,255,255,0.25)"} 1px, transparent 1px),
          linear-gradient(90deg, ${scored ? "rgba(255,115,0,0.7)" : "rgba(255,255,255,0.25)"} 1px, transparent 1px)
        `,
        backgroundSize: "18px 18px",
        boxShadow: scored
          ? "0 0 40px rgba(255,115,0,0.6)"
          : "none"
      }}
    />

    {/* LEFT POST */}
    <div
      className="absolute left-0 top-0 h-full w-[0.5] transition-all duration-300"
      style={{
        background: scored ? "#ff7300" : "rgba(255,255,255,0.8)",
        boxShadow: scored ? "0 0 12px #ff7300" : "none"
      }}
    />

    {/* RIGHT POST */}
    <div
      className="absolute right-0 top-0 h-full w-[0.5] transition-all duration-300"
      style={{
        background: scored ? "#ff7300" : "rgba(255,255,255,0.8)",
        boxShadow: scored ? "0 0 12px #ff7300" : "none"
      }}
    />

    {/* CROSSBAR */}
    <div
      className="absolute top-0 left-0 w-full h-[0.5] transition-all duration-300"
      style={{
        background: scored ? "#ff7300" : "rgba(255,255,255,0.8)",
        boxShadow: scored ? "0 0 12px #ff7300" : "none"
      }}
    />

    {/* DEPTH BARS */}
    <div
      className="absolute left-0 top-0 h-full w-[0.5]"
      style={{
        transform: "translateZ(-40px)",
        background: scored ? "rgba(255,115,0,0.5)" : "rgba(255,255,255,0.4)"
      }}
    />
    <div
      className="absolute right-0 top-0 h-full w-[0.5]"
      style={{
        transform: "translateZ(-40px)",
        background: scored ? "rgba(255,115,0,0.5)" : "rgba(255,255,255,0.4)"
      }}
    />

    {/* TEXT */}
    <div
      className="absolute inset-0 flex items-center justify-center
      text-3xl sm:text-6xl font-mono tracking-widest transition-all duration-300"
      style={{
        color: scored ? "#ff7300" : "white",
        textShadow: scored ? "0 0 12px #ff7300" : "none"
      }}
    >
      START
    </div>

  </div>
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
