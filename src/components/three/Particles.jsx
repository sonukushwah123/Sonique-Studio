import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Particles({ count = 220, radius = 8 }) {
  const ref = useRef(null)
  const { positions, sizes, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * radius * 2
      positions[i * 3 + 1] = (Math.random() - 0.5) * radius * 2
      positions[i * 3 + 2] = (Math.random() - 0.5) * radius * 2
      sizes[i] = Math.random() * 0.06 + 0.015
      speeds[i] = Math.random() * 0.4 + 0.2
    }
    return { positions, sizes, speeds }
  }, [count, radius])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (!ref.current) return
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(t * speeds[i] + i) * 0.0035
      arr[i * 3 + 0] += Math.cos(t * speeds[i] * 0.6 + i) * 0.002
      if (arr[i * 3 + 1] > radius) arr[i * 3 + 1] = -radius
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.rotation.y = t * 0.02
  })

  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 64
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,240,200,1)')
    g.addColorStop(0.4, 'rgba(244,230,190,0.6)')
    g.addColorStop(1, 'rgba(244,230,190,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        map={tex}
        transparent
        depthWrite={false}
        size={0.18}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        color="#F4E6BE"
      />
    </points>
  )
}
