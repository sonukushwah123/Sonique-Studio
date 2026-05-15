import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, Play, Film } from 'lucide-react'
import HeroScene from '../three/HeroScene'
import MagneticButton from '../ui/MagneticButton'
import { heroVideos } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const root = useRef(null)
  const titleRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.2 })
      tl.from('.hero-eyebrow', { y: 30, opacity: 0, duration: 0.9 })
        .from('.hero-line', { y: 80, opacity: 0, duration: 1.1, stagger: 0.1 }, '-=0.6')
        .from('.hero-sub',   { y: 20, opacity: 0, duration: 0.9 }, '-=0.5')
        .from('.hero-cta',   { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, '-=0.55')
        .from('.hero-meta',  { opacity: 0, duration: 0.8 }, '-=0.4')

      // Pin & parallax
      gsap.to('.hero-bg-video', {
        yPercent: 25,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-overlay', {
        opacity: 1,
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=80%', scrub: true },
      })
      gsap.to('.hero-text-stack', {
        yPercent: -20,
        opacity: 0.0,
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // Auto-rotate background videos
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    let idx = 0
    const next = () => {
      idx = (idx + 1) % heroVideos.length
      v.src = heroVideos[idx]
      v.load()
      v.play().catch(() => {})
    }
    v.addEventListener('ended', next)
    return () => v.removeEventListener('ended', next)
  }, [])

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Background cinematic video */}
      <video
        ref={videoRef}
        className="hero-bg-video absolute inset-0 h-full w-full object-cover opacity-40"
        src={heroVideos[0]}
        autoPlay
        muted
        playsInline
        loop={false}
        preload="auto"
      />

      {/* Overlays */}
      <div className="hero-overlay absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_85%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
      <div className="grid-bg absolute inset-0 opacity-30" />

      {/* 3D Scene layer */}
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* Content */}
      <div className="container-x relative z-20 flex h-full flex-col justify-center pt-24">
        <div className="hero-text-stack max-w-5xl">
          <div className="hero-eyebrow mb-6 flex items-center gap-3 text-fluid-eyebrow text-gold-200">
            <span className="h-px w-12 bg-gold-200/60" />
            Sonique Studio · Cinematic Wedding Films
          </div>

          <h1 ref={titleRef} className="h-display text-fluid-hero">
            <span className="hero-line block">Every love story</span>
            <span className="hero-line block italic text-ivory/85">
              deserves a <span className="gold-text">cinematic</span>
            </span>
            <span className="hero-line block">memory.</span>
          </h1>

          <p className="hero-sub mt-8 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            Wedding films that feel like movies. Slow, golden, intentional —
            crafted for couples who treat their love story like cinema.
          </p>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton variant="primary" cursor="Watch">
              <Play size={16} /> Watch Story Reel
            </MagneticButton>
            <MagneticButton variant="ghost" cursor="Explore">
              <Film size={16} /> Explore Wedding Films
            </MagneticButton>
          </div>

          <div className="hero-meta mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-[11px] uppercase tracking-[0.35em] text-ivory/50">
            <span>Awwwards-grade direction</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span>Featured in Vogue Weddings</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span>196+ films · 4 continents</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-ivory/60"
      >
        Scroll
        <ChevronDown size={16} className="text-gold-200" />
      </motion.div>

      {/* Side meta — decorative */}
      <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 rotate-90 origin-right text-[10px] uppercase tracking-[0.5em] text-ivory/40 lg:block">
        Roll 01 · Take 04 · 24 fps
      </div>
    </section>
  )
}
