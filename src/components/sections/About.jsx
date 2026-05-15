import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

export default function About() {
  const root = useRef(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [80, -80])
  const yImg = useTransform(scrollYProgress, [0, 1], [-50, 50])

  return (
    <section id="about" ref={root} className="relative overflow-hidden py-32 sm:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Visual */}
        <motion.div style={{ y: yImg }} className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] gold-border-glow">
            <motion.img
              initial={{ scale: 1.2, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
              src="https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Director portrait"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[10px] uppercase tracking-[0.35em] text-ivory/70">
              <span>Director · Sonu Pal</span>
              <span className="font-mono">SO/01</span>
            </div>
          </div>

          {/* Floating glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="glass-strong absolute -right-2 top-10 hidden w-56 rounded-2xl p-4 sm:block"
          >
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold-200">Aperture</div>
            <div className="h-display mt-2 text-3xl">f/1.4</div>
            <div className="mt-1 text-xs text-ivory/60">Cinematic shallow depth.</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="glass-strong absolute -bottom-6 left-2 w-60 rounded-2xl p-4"
          >
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold-200">Color</div>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-gold-grad" />
              <span className="h-6 w-6 rounded-full bg-[#E8D9B5]" />
              <span className="h-6 w-6 rounded-full bg-[#1c1410]" />
              <span className="h-6 w-6 rounded-full bg-[#5a82a8]" />
            </div>
            <div className="mt-2 text-xs text-ivory/60">Custom champagne grade.</div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div style={{ y }} className="flex flex-col justify-center lg:col-span-7">
          <SectionHeader
            eyebrow="The Studio"
            title="A boutique cinematic studio for couples who treat<br/> their love like <em class='gold-text not-italic'>art direction</em>."
            lead="Sonique is a wedding film and photography studio led by director Sonu Pal. We work with a small list of couples each year, traveling anywhere in the world to craft slow, intentional films that age like cinema — not content."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              { k: 'Direction',     v: 'Cinematic. Documentary. Editorial.' },
              { k: 'Crew',          v: 'Two-camera union DPs · FPV pilots · DIT' },
              { k: 'Delivery',      v: '60-sec teaser in 24h · Feature in 6 weeks' },
              { k: 'Travel',        v: 'India · Europe · UAE · USA · Bali' },
            ].map((it) => (
              <div key={it.k} className="glass rounded-2xl p-5">
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold-200">{it.k}</div>
                <div className="mt-2 text-sm text-ivory/85">{it.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
