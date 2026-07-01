"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useTheme } from "@/lib/theme"

function ParticleField({ dark }: { dark: boolean }) {
  const groupA = useRef<THREE.Points>(null)
  const groupB = useRef<THREE.Points>(null)

  const [posA, posB] = useMemo(() => {
    const make = (count: number, spread: number) => {
      const arr = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (Math.random() - 0.5) * spread
        arr[i * 3 + 1] = (Math.random() - 0.5) * spread
        arr[i * 3 + 2] = (Math.random() - 0.5) * spread
      }
      return arr
    }
    return [make(700, 14), make(400, 20)]
  }, [])

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime()
    if (groupA.current) {
      groupA.current.rotation.y = t * 0.02 + pointer.x * 0.08
      groupA.current.rotation.x = t * 0.01 + pointer.y * 0.05
    }
    if (groupB.current) {
      groupB.current.rotation.y = -t * 0.015
      groupB.current.rotation.x = t * 0.008
    }
  })

  const colorA = dark ? "#6fe3ff" : "#0e8fae"
  const colorB = dark ? "#ff9d4d" : "#d9711a"

  return (
    <>
      <points ref={groupA}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[posA, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color={colorA} transparent opacity={0.55} sizeAttenuation />
      </points>
      <points ref={groupB}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[posB, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.02} color={colorB} transparent opacity={0.35} sizeAttenuation />
      </points>
    </>
  )
}

function WaveGrid({ dark }: { dark: boolean }) {
  const geomRef = useRef<THREE.PlaneGeometry>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const geom = geomRef.current
    if (!geom) return
    const pos = geom.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = Math.sin(x * 0.6 + t * 0.6) * 0.15 + Math.cos(y * 0.6 + t * 0.4) * 0.15
      pos.setZ(i, z)
    }
    pos.needsUpdate = true
  })

  return (
    <mesh rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -3.2, -2]}>
      <planeGeometry ref={geomRef} args={[18, 12, 40, 28]} />
      <meshBasicMaterial
        color={dark ? "#8891a1" : "#656b78"}
        wireframe
        transparent
        opacity={dark ? 0.18 : 0.12}
      />
    </mesh>
  )
}

export default function AmbientField() {
  const { theme } = useTheme()
  const dark = theme === "dark"

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ParticleField dark={dark} />
        <WaveGrid dark={dark} />
      </Canvas>
    </div>
  )
}