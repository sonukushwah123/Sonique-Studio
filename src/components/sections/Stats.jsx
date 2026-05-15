import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stats } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function Stats() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.stat').forEach((el, i) => {
        const target = +el.dataset.value
        const out = el.querySelector('.num')
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: 'power3.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => { out.textContent = Math.round(obj.v).toLocaleString() },
        })
        gsap.from(el, {
          y: 60, opacity: 0, duration: 0.9, delay: i * 0.06,
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="hairline mb-12" />
        <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="stat group relative flex flex-col items-start border-l border-white/10 pl-5 first:border-l-0 first:pl-0 sm:pl-8"
              data-value={s.value}
            >
              <div className="h-display flex items-baseline gap-1">
                <span className="num gold-text text-5xl sm:text-6xl">0</span>
                <span className="text-3xl text-gold-200">{s.suffix}</span>
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.3em] text-ivory/60">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="hairline mt-12" />
      </div>
    </section>
  )
}
