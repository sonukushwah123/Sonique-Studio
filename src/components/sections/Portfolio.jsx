import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../ui/SectionHeader'
import { portfolio } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function Portfolio() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.pf-item').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 1.1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
          }
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const span = (s) => {
    if (s === 'tall') return 'sm:row-span-2'
    if (s === 'wide') return 'sm:col-span-2'
    return ''
  }

  return (
    <section id="portfolio" ref={root} className="relative py-32 sm:py-40">
      <div className="container-x">
        <SectionHeader
          eyebrow="Selected Work"
          title="A portfolio that <em class='gold-text not-italic'>plays like a trailer</em>."
          lead="Recent films, editorial shoots and brand commissions. Hover to feel the frame."
        />

        <div className="mt-14 grid auto-rows-[260px] grid-cols-1 gap-5 sm:grid-cols-2 sm:auto-rows-[240px] lg:grid-cols-3 lg:auto-rows-[300px]">
          {portfolio.map((p, i) => (
            <motion.a
              key={p.id}
              href="#"
              data-cursor="Play"
              className={`pf-item group relative overflow-hidden rounded-3xl ${span(p.span)}`}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent opacity-90 transition group-hover:opacity-100" />
              {/* film bars */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-ink/80 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-ink/80 to-transparent opacity-0 transition group-hover:opacity-100" />

              <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-gold-200">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-200" />
                {p.tag}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <h3 className="h-display text-2xl text-ivory translate-y-2 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-3xl">
                  {p.title}
                </h3>
                <div className="mt-1 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-ivory/60">
                  <span>{p.place}</span>
                  <span className="font-mono">SO/{String(i + 1).padStart(2, '0')}</span>
                </div>
              </div>

              {/* corner play */}
              <div className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full glass-strong opacity-0 transition group-hover:opacity-100">
                <span className="block h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-gold-200 ml-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
