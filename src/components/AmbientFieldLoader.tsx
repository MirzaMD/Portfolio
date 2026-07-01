"use client"

import dynamic from "next/dynamic"
import { usePathname } from "next/navigation"

const AmbientField = dynamic(() => import("@/components/AmbientField"), {
  ssr: false,
})

export default function AmbientFieldLoader() {
  const pathname = usePathname()

  // VectorGraph already owns a Canvas on the home page — don't stack
  // a second WebGL context on top of it.
  if (pathname === "/") return null

  return <AmbientField />
}