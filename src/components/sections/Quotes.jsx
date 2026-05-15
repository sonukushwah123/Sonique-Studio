import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { quotes } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function Quotes() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.q-line').forEach((el) => {
        const chars = el.querySelectorAll('.ch')
        gsap.from(chars, {
          yPercent: 110,
          opacity: 0,
          stagger: 0.012,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const split = (s) =>
    s.split('').map((c, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom">
        <span className="ch inline-block">{c === ' ' ? ' ' : c}</span>
      </span>
    ))

  return (
    <section ref={root} className="relative py-32 sm:py-44">
      <div className="container-x flex flex-col gap-24">
        {quotes.map((q, idx) => (
          <div key={idx} className={`max-w-5xl ${idx % 2 ? 'self-end text-right' : 'self-start text-left'}`}>
            <div className="text-fluid-eyebrow mb-6 text-gold-200">— Manifesto · {String(idx + 1).padStart(2, '0')}</div>
            <h3 className="h-display q-line text-fluid-h2 leading-[1.05]">{split(q.big)}</h3>
            <h3 className="h-display q-line gold-text mt-3 text-fluid-h2 italic leading-[1.05]">{split(q.accent)}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}
