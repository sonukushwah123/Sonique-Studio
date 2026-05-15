import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { testimonials } from '../../data/content'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const next = () => setI((v) => (v + 1) % testimonials.length)
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    const id = setInterval(next, 6500)
    return () => clearInterval(id)
  }, [])

  const t = testimonials[i]

  return (
    <section className="relative overflow-hidden py-32 sm:py-40">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-25" />
      <div className="container-x">
        <SectionHeader
          eyebrow="Kind Words"
          title="Heard from couples & <em class='gold-text not-italic'>creative directors</em>."
          align="center"
        />

        <div className="relative mx-auto mt-14 max-w-4xl">
          <div className="relative h-[420px] sm:h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -30, filter: 'blur(12px)' }}
                transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                className="glass-strong absolute inset-0 flex flex-col items-center justify-center rounded-[28px] p-8 text-center sm:p-12"
              >
                <Quote className="text-gold-200" size={28} />
                <p className="font-display mt-6 text-2xl leading-relaxed text-ivory sm:text-3xl">
                  “{t.text}”
                </p>
                <div className="mt-8 flex flex-col items-center gap-3">
                  <img src={t.img} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-gold-200/50" loading="lazy" />
                  <div className="text-sm uppercase tracking-[0.3em] text-ivory/80">{t.name}</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-gold-200">{t.role}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button data-cursor="Prev" onClick={prev} className="grid h-12 w-12 place-items-center rounded-full glass transition hover:scale-110">
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-10 bg-gold-grad' : 'w-3 bg-white/15'}`}
                />
              ))}
            </div>
            <button data-cursor="Next" onClick={next} className="grid h-12 w-12 place-items-center rounded-full glass transition hover:scale-110">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
