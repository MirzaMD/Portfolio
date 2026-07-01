"use client"

import { useMemo, useRef, useState } from "react"
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber"
import * as THREE from "three"
import { useRouter } from "next/navigation"
import { useTheme } from "@/lib/theme"

export type GraphNode = {
  id: string
  label: string
  href: string
  position: [number, number, number]
}

function CenterNode({ dark }: { dark: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const s = 1 + Math.sin(clock.getElapsedTime() * 1.6) * 0.06
    ref.current.scale.setScalar(s)
  })
  return (
    <mesh ref={ref}>
      {/* radius, 0 detail = 20 triangles instead of subdivided hundreds */}
      <icosahedronGeometry args={[0.5, 0]} />
      <meshBasicMaterial
        color={dark ? "#ff9d4d" : "#d9711a"}
        wireframe
        transparent
        opacity={0.9}
      />
    </mesh>
  )
}

function ProjectNode({
  node,
  dark,
  onNavigate,
  onHover,
}: {
  node: GraphNode
  dark: boolean
  onNavigate: (href: string) => void
  onHover: (label: string | null, x: number, y: number) => void
}) {
  const ref = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.position.y =
      node.position[1] + Math.sin(t * 0.8 + node.position[0]) * 0.12
  })

  const color = dark ? "#6fe3ff" : "#0e8fae"

  return (
    <mesh
      ref={ref}
      position={node.position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation()
        setHovered(true)
        onHover(node.label, e.clientX, e.clientY)
        document.body.style.cursor = "pointer"
      }}
      onPointerMove={(e: ThreeEvent<PointerEvent>) => {
        if (hovered) onHover(node.label, e.clientX, e.clientY)
      }}
      onPointerOut={() => {
        setHovered(false)
        onHover(null, 0, 0)
        document.body.style.cursor = "auto"
      }}
      onClick={() => onNavigate(node.href)}
    >
      {/* low-poly sphere: 12x8 segments instead of 24x24 */}
      <sphereGeometry args={[hovered ? 0.15 : 0.11, 12, 8]} />
      <meshBasicMaterial color={color} transparent opacity={hovered ? 1 : 0.85} />
    </mesh>
  )
}

// Plain vanilla-three line segments instead of drei's <Line> (which pulls
// in a heavier fat-line/meshline implementation under the hood).
function Edges({ nodes, dark }: { nodes: GraphNode[]; dark: boolean }) {
  const geometry = useMemo(() => {
    const points: number[] = []
    nodes.forEach((n) => {
      points.push(0, 0, 0, ...n.position)
    })
    const geom = new THREE.BufferGeometry()
    geom.setAttribute("position", new THREE.Float32BufferAttribute(points, 3))
    return geom
  }, [nodes])

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color={dark ? "#8891a1" : "#656b78"}
        transparent
        opacity={0.35}
      />
    </lineSegments>
  )
}

function Scene({
  nodes,
  onNavigate,
  onHover,
}: {
  nodes: GraphNode[]
  onNavigate: (href: string) => void
  onHover: (label: string | null, x: number, y: number) => void
}) {
  const { theme } = useTheme()
  const dark = theme === "dark"
  const group = useRef<THREE.Group>(null)

  useFrame(({ clock, pointer }) => {
    if (!group.current) return
    const t = clock.getElapsedTime()
    group.current.rotation.y = t * 0.06 + pointer.x * 0.25
    group.current.rotation.x = pointer.y * 0.12
  })

  return (
    <group ref={group}>
      <Edges nodes={nodes} dark={dark} />
      <CenterNode dark={dark} />
      {nodes.map((n) => (
        <ProjectNode
          key={n.id}
          node={n}
          dark={dark}
          onNavigate={onNavigate}
          onHover={onHover}
        />
      ))}
    </group>
  )
}

export default function VectorGraph({ nodes }: { nodes: GraphNode[] }) {
  const router = useRouter()
  const [tooltip, setTooltip] = useState<{
    label: string
    x: number
    y: number
  } | null>(null)

  const camPos = useMemo<[number, number, number]>(() => [0, 0, 4.6], [])

  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: camPos, fov: 45 }}
        dpr={1}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      >
        <Scene
          nodes={nodes}
          onNavigate={(href) => router.push(href)}
          onHover={(label, x, y) =>
            setTooltip(label ? { label, x, y } : null)
          }
        />
      </Canvas>

      {/* Label rendered as plain HTML, not WebGL text — cheap, and only
          exists while a node is actually hovered. */}
      {tooltip && (
        <div
          className="pointer-events-none fixed z-30 font-data text-xs px-2 py-1 rounded surface"
          style={{
            left: tooltip.x + 14,
            top: tooltip.y + 14,
          }}
        >
          {tooltip.label}
        </div>
      )}
    </div>
  )
}