import { Canvas } from '@react-three/fiber'
import { Environment, Float, ContactShadows, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { Suspense, useEffect, useRef } from 'react'
import * as THREE from 'three'
import CinematicCamera from './CinematicCamera'
import Particles from './Particles'
import FilmReel from './FilmReel'
import useMousePosition from '../../hooks/useMousePosition'
import { useIsMobile } from '../../hooks/useMediaQuery'

export default function HeroScene() {
  const mouse = useMousePosition()
  const scrollRef = useRef(0)
  const isMobile = useIsMobile()

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / (h * 1.5)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Canvas
      shadows
      dpr={[1, isMobile ? 1.5 : 2]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      camera={{ position: [0, 0.4, 6.5], fov: 38, near: 0.1, far: 50 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <color attach="background" args={['#000']} />
      <fog attach="fog" args={['#0a0a0a', 8, 22]} />

      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 6]} intensity={1.6} color="#F4E6BE" castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-4, 2, -3]} intensity={1.4} color="#D9B25A" />
        <pointLight position={[3, -2, 4]} intensity={0.6} color="#7FB6FF" />

        <Float floatIntensity={0.6} rotationIntensity={0.15} speed={1.2}>
          <CinematicCamera scrollRef={scrollRef} mouseRef={mouse} />
        </Float>

        {!isMobile && (
          <>
            <Float floatIntensity={1.2} rotationIntensity={0.6} speed={1.6}>
              <FilmReel position={[-3.4, 1.6, -2]} scale={0.7} />
            </Float>
            <Float floatIntensity={1.5} rotationIntensity={0.4} speed={1.1}>
              <FilmReel position={[3.6, -1.8, -1.5]} scale={0.5} speed={-0.6} />
            </Float>
          </>
        )}

        <Particles count={isMobile ? 90 : 240} radius={9} />

        <ContactShadows position={[0, -1.6, 0]} opacity={0.45} scale={10} blur={2.4} far={4} color="#000" />
        <Environment
          files="studio_small_03_1k.hdr"
          path="https://raw.githubusercontent.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/"
        />
      </Suspense>
    </Canvas>
  )
}
