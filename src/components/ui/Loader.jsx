import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(true)

  useEffect(() => {
    let p = 0
    const tick = () => {
      // ease-out toward 100
      p += (100 - p) * 0.045 + 0.4
      if (p >= 99.5) p = 100
      setProgress(p)
      if (p < 100) requestAnimationFrame(tick)
      else {
        setTimeout(() => {
          setOpen(false)
          setTimeout(() => onDone?.(), 900)
        }, 350)
      }
    }
    const id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [onDone])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          {/* Sweep curtain */}
          <motion.div
            className="absolute inset-0 origin-top bg-ink"
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
          />
          <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-px w-10 bg-gold-200/60" />
              <span className="text-fluid-eyebrow text-gold-200">Sonique Studio</span>
              <div className="h-px w-10 bg-gold-200/60" />
            </div>
            <h1 className="h-display gold-text text-center text-4xl sm:text-5xl">
              Cinematic<br />Wedding Films
            </h1>
            <div className="mt-12 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full origin-left bg-gold-grad"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ ease: 'linear', duration: 0.05 }}
                style={{ transformOrigin: 'left' }}
              />
            </div>
            <div className="mt-3 flex w-full justify-between text-[10px] uppercase tracking-[0.3em] text-ivory/60">
              <span>Loading reel</span>
              <span className="font-mono">{Math.floor(progress).toString().padStart(3, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
