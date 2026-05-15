import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../ui/SectionHeader'
import { story } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function LoveStory() {
  const root = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.story-card')
      if (!cards.length) return
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches
      if (!isDesktop) return

      // Horizontal scroll storytelling on desktop
      const scrollLength = () => track.current.scrollWidth - window.innerWidth + 80
      gsap.to(track.current, {
        x: () => -scrollLength(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${scrollLength()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      cards.forEach((card, idx) => {
        const img = card.querySelector('.story-img')
        gsap.fromTo(img, { scale: 1.2 }, {
          scale: 1,
          ease: 'power2.out',
          duration: 1.4,
          delay: 0.05 * idx,
          scrollTrigger: { trigger: card, start: 'top 90%' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="story" ref={root} className="relative overflow-hidden py-32 sm:py-40 lg:py-0 lg:h-screen">
      <div className="container-x lg:absolute lg:left-0 lg:right-0 lg:top-16 lg:z-20">
        <SectionHeader
          eyebrow="Love Story Experience"
          title="Six chapters. <em class='gold-text not-italic'>One unforgettable film.</em>"
          lead="Every wedding we shoot is structured like a feature script — six emotional acts, each shot for the cut, not the camera."
        />
      </div>

      <div
        ref={track}
        className="mt-12 flex flex-col gap-8 px-5 sm:px-8 md:px-12 lg:mt-0 lg:h-screen lg:flex-row lg:items-center lg:gap-10 lg:pl-[8vw] lg:pr-[8vw] lg:pt-44 lg:pb-20"
      >
        {story.map((s, i) => (
          <article
            key={s.step}
            className="story-card glass-strong relative w-full shrink-0 overflow-hidden rounded-[28px] lg:h-[68vh] lg:w-[42vw]"
          >
            <div className="relative h-72 w-full overflow-hidden sm:h-96 lg:h-[60%]">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="story-img h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.4em] text-gold-200">
                Chapter {s.step}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="h-display text-3xl sm:text-4xl">{s.title}</h3>
              <p className="mt-3 text-base text-ivory/70 sm:text-lg">{s.quote}</p>
              <div className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ivory/50">
                <span className="h-px w-6 bg-gold-200/50" />
                Scene {i + 1} of {story.length}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
