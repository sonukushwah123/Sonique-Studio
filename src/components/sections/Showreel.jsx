import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { heroVideos } from '../../data/content'

export default function Showreel() {
  const root = useRef(null)
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(true)

  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0.85, 1, 1, 0.92])
  const radius = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], ['48px', '0px', '0px', '36px'])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = muted
    if (playing) v.play().catch(() => {})
    else v.pause()
  }, [muted, playing])

  return (
    <section id="showreel" ref={root} className="relative py-24 sm:py-36">
      <div className="container-x mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-fluid-eyebrow text-gold-200">
            <span className="h-px w-10 bg-gold-200/60" /> Showreel · 2025
          </div>
          <h2 className="h-display mt-4 text-fluid-h2">
            The <em className="gold-text not-italic">Sonique</em> reel.
          </h2>
        </div>
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-ivory/50">
          <span className="font-mono">02:14</span> · 4K · 24 fps · DaVinci Color
        </div>
      </div>

      <div className="container-x">
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative aspect-video w-full overflow-hidden bg-ink shadow-gold-soft"
          data-cursor={playing ? 'Pause' : 'Play'}
          onClick={() => setPlaying((v) => !v)}
        >
          <video
            ref={videoRef}
            src={heroVideos[0]}
            autoPlay
            loop
            muted={muted}
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Letterbox bars */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[6%] bg-ink" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[6%] bg-ink" />

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="absolute inset-x-0 bottom-[10%] mx-auto max-w-2xl px-6 text-center"
          >
            <p className="font-display text-xl italic text-ivory drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-3xl">
              “…and in that moment, every frame became forever.”
            </p>
          </motion.div>

          {/* HUD overlay */}
          <div className="pointer-events-none absolute left-5 top-[10%] text-[10px] font-mono tracking-[0.25em] text-ivory/80">
            REC ● 04:21<br />ISO 800 · T2.0
          </div>
          <div className="pointer-events-none absolute right-5 top-[10%] text-right text-[10px] font-mono tracking-[0.25em] text-ivory/80">
            SONIQUE STUDIO<br />SCN 14 · TK 02
          </div>

          {/* Play/Mute controls */}
          <div className="absolute bottom-[10%] right-5 flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); setPlaying((v) => !v) }}
              className="grid h-11 w-11 place-items-center rounded-full glass-strong text-ivory transition hover:scale-110"
              data-cursor=""
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setMuted((v) => !v) }}
              className="grid h-11 w-11 place-items-center rounded-full glass-strong text-ivory transition hover:scale-110"
              data-cursor=""
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>

          {/* Progress timeline */}
          <div className="absolute bottom-[6%] left-5 right-5 h-px bg-white/15">
            <motion.div
              className="h-full bg-gold-grad"
              style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
