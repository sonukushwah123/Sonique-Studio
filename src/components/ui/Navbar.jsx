import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Story',       href: '#about' },
  { label: 'Experience',  href: '#story' },
  { label: 'Services',    href: '#services' },
  { label: 'Portfolio',   href: '#portfolio' },
  { label: 'Showreel',    href: '#showreel' },
  { label: 'Contact',     href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (!el) return
    const lenis = window.__lenis
    if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className="container-x">
          <div
            className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
              scrolled ? 'glass shadow-gold-soft' : 'bg-transparent'
            }`}
          >
            <a href="#top" data-cursor="Home" onClick={(e) => { e.preventDefault(); goTo('#top') }} className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gold-grad text-ink shadow-gold">
                <span className="font-display text-lg font-semibold">S</span>
              </div>
              <div className="leading-tight">
                <div className="h-display text-base sm:text-lg">Sonique</div>
                <div className="text-[9px] uppercase tracking-[0.4em] text-ivory/60">Studio</div>
              </div>
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); goTo(l.href) }}
                  data-cursor=""
                  className="group relative rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-ivory/80 transition hover:text-ivory"
                >
                  <span className="relative z-10">{l.label}</span>
                  <span className="absolute inset-0 scale-90 rounded-full bg-white/0 transition group-hover:scale-100 group-hover:bg-white/5" />
                </a>
              ))}
            </nav>

            <button
              data-cursor="Book"
              onClick={() => goTo('#contact')}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gold-grad px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink shadow-gold transition hover:shadow-[0_0_60px_-10px_rgba(217,178,90,0.85)]"
            >
              Book a Call
            </button>

            <button
              aria-label="Menu"
              data-cursor="Menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full glass lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
            <div className="container-x flex flex-1 flex-col justify-center gap-2 pt-24">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); goTo(l.href) }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.05, ease: [0.65, 0, 0.35, 1], duration: 0.7 }}
                  className="h-display block py-3 text-[13vw] leading-none gold-text"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-10 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-ivory/60">
                <div className="hairline flex-1" />
                <span>Cinematic since 2018</span>
                <div className="hairline flex-1" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
