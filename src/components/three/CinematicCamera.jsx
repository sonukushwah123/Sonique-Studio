import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Procedural Sony-style cinematic camera built from primitives.
 * Designed to be a stand-in for a real .glb model — replace
 * <CameraBody /> with <Gltf src="/models/sony-camera.glb"/> when ready.
 */
export default function CinematicCamera({ scrollRef, mouseRef }) {
  const group = useRef(null)
  const lensFlare = useRef(null)

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const s = scrollRef?.current ?? 0
    const mx = (mouseRef?.current?.x ?? 0.5) - 0.5
    const my = (mouseRef?.current?.y ?? 0.5) - 0.5

    // Scroll-driven rotation — full reveal as you scroll
    const targetRY = s * Math.PI * 2.2 + mx * 0.4
    const targetRX = -0.15 + Math.sin(t * 0.3) * 0.05 + my * 0.25 + s * 0.6
    group.current.rotation.y += (targetRY - group.current.rotation.y) * 0.06
    group.current.rotation.x += (targetRX - group.current.rotation.x) * 0.06

    // Subtle floating
    group.current.position.y = Math.sin(t * 0.8) * 0.08 - s * 0.4

    if (lensFlare.current) {
      lensFlare.current.material.opacity = 0.55 + Math.sin(t * 2.4) * 0.15
    }
  })

  return (
    <group ref={group} dispose={null}>
      <CameraBody />
      {/* lens flare quad */}
      <mesh ref={lensFlare} position={[1.55, 0, 0.05]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.8, 48]} />
        <meshBasicMaterial color="#FBE9B6" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

function CameraBody() {
  const bodyMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#0d0d10', metalness: 0.85, roughness: 0.35 }),
    []
  )
  const goldMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#D9B25A', metalness: 1, roughness: 0.18, emissive: '#3a2a0e', emissiveIntensity: 0.3 }),
    []
  )
  const lensMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#0a0a0a', metalness: 0.95, roughness: 0.25 }),
    []
  )
  const glassMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#1c2a3a',
      metalness: 0.2,
      roughness: 0.05,
      transmission: 0.6,
      thickness: 0.4,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      emissive: '#3b6c8c',
      emissiveIntensity: 0.18,
    }),
    []
  )
  const screenMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#88a4c2', emissive: '#5a82a8', emissiveIntensity: 0.7, roughness: 0.3 }),
    []
  )

  return (
    <group scale={1.05}>
      {/* main body */}
      <mesh material={bodyMat} castShadow receiveShadow>
        <boxGeometry args={[2.6, 1.7, 1.25]} />
      </mesh>
      {/* grip */}
      <mesh material={bodyMat} position={[1.0, -0.15, 0]}>
        <boxGeometry args={[0.7, 1.55, 1.18]} />
      </mesh>
      {/* top plate */}
      <mesh material={bodyMat} position={[0, 0.95, 0]}>
        <boxGeometry args={[2.55, 0.25, 1.2]} />
      </mesh>
      {/* viewfinder hump */}
      <mesh material={bodyMat} position={[-0.5, 1.2, 0]}>
        <boxGeometry args={[0.85, 0.45, 1.0]} />
      </mesh>
      {/* hot shoe */}
      <mesh material={goldMat} position={[-0.5, 1.5, 0]}>
        <boxGeometry args={[0.55, 0.12, 0.7]} />
      </mesh>
      {/* shutter button */}
      <mesh material={goldMat} position={[1.05, 1.12, 0.45]}>
        <cylinderGeometry args={[0.11, 0.11, 0.1, 24]} />
      </mesh>
      {/* mode dial */}
      <mesh material={goldMat} position={[0.55, 1.18, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.18, 32]} />
      </mesh>
      {/* back screen */}
      <mesh material={screenMat} position={[0, 0, -0.64]}>
        <boxGeometry args={[1.85, 1.25, 0.04]} />
      </mesh>
      {/* lens mount */}
      <mesh material={bodyMat} position={[1.05, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.78, 0.78, 0.18, 48]} />
      </mesh>
      {/* lens barrel 1 */}
      <mesh material={lensMat} position={[1.55, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.7, 0.78, 0.7, 48]} />
      </mesh>
      {/* gold ring */}
      <mesh material={goldMat} position={[1.92, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.72, 0.72, 0.08, 48]} />
      </mesh>
      {/* lens barrel 2 */}
      <mesh material={lensMat} position={[2.2, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.66, 0.7, 0.45, 48]} />
      </mesh>
      {/* front element / glass */}
      <mesh material={glassMat} position={[2.46, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.58, 0.58, 0.12, 48]} />
      </mesh>
      {/* hood lip */}
      <mesh material={lensMat} position={[2.55, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.6, 0.05, 16, 48]} />
      </mesh>
      {/* brand plate */}
      <mesh material={goldMat} position={[0.1, 0.0, 0.63]}>
        <boxGeometry args={[0.9, 0.12, 0.02]} />
      </mesh>
      {/* strap lugs */}
      {[-1, 1].map((s) => (
        <mesh key={s} material={goldMat} position={[-1.2, 0.6 * s, 0]}>
          <torusGeometry args={[0.09, 0.025, 12, 24]} />
        </mesh>
      ))}
    </group>
  )
}
