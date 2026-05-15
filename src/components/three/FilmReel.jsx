import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FilmReel({ position = [0, 0, 0], scale = 1, speed = 0.4 }) {
  const ref = useRef(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.z = state.clock.elapsedTime * speed
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7) * 0.1
  })

  const goldMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#D9B25A', metalness: 1, roughness: 0.2 }),
    []
  )
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#15131A', metalness: 0.6, roughness: 0.4 }),
    []
  )

  const spokes = Array.from({ length: 6 })
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh material={darkMat}><cylinderGeometry args={[1, 1, 0.08, 48]} /></mesh>
      <mesh material={goldMat} position={[0, 0.045, 0]}><torusGeometry args={[0.95, 0.04, 16, 64]} /></mesh>
      <mesh material={goldMat} position={[0, -0.045, 0]}><torusGeometry args={[0.95, 0.04, 16, 64]} /></mesh>
      <mesh material={goldMat}><cylinderGeometry args={[0.18, 0.18, 0.12, 32]} /></mesh>
      {spokes.map((_, i) => (
        <mesh key={i} material={goldMat} rotation={[0, 0, (i / spokes.length) * Math.PI * 2]}>
          <boxGeometry args={[0.06, 0.86, 0.04]} />
        </mesh>
      ))}
    </group>
  )
}
