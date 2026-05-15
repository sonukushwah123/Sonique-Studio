import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import * as Icons from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { services } from '../../data/content'

function ServiceCard({ s, i }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 18 })
  const glowX = useTransform(mx, [0, 1], ['0%', '100%'])
  const glowY = useTransform(my, [0, 1], ['0%', '100%'])
  const glowBg = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(244,230,190,0.20), transparent 50%)`
  )

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => { mx.set(0.5); my.set(0.5) }

  const Icon = Icons[s.icon] || Icons.Sparkles

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
      data-cursor="View"
      className="group relative overflow-hidden rounded-3xl"
    >
      <div className="glass relative flex h-full min-h-[260px] flex-col justify-between rounded-3xl p-7">
        {/* dynamic light */}
        <motion.div
          aria-hidden
          style={{ background: glowBg }}
          className="pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 flex items-start justify-between">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-grad text-ink shadow-gold transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
            <Icon size={22} />
          </div>
          <span className="font-mono text-[10px] tracking-[0.25em] text-ivory/40">
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="relative z-10 mt-10">
          <h3 className="h-display text-2xl sm:text-[28px]">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ivory/65">{s.desc}</p>
        </div>
        <div className="relative z-10 mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold-200/80 transition group-hover:text-gold-200">
          Discover
          <span className="inline-block h-px w-6 bg-gold-200/50 transition-all group-hover:w-12" />
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative py-32 sm:py-40">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Services"
          title="Cinema-grade craft, <em class='gold-text not-italic'>tailored to your story</em>."
          lead="Twelve disciplines, one cinematic language. Every service is led by the director — never outsourced."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
