import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function MagneticButton({
  as: Tag = 'button',
  children,
  className = '',
  variant = 'primary',
  cursor = 'View',
  ...props
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 })
  const rx = useTransform(sy, [-30, 30], [10, -10])
  const ry = useTransform(sx, [-30, 30], [-10, 10])

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.35
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.35
    x.set(dx); y.set(dy)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  const base = variant === 'primary'
    ? 'bg-gold-grad text-ink shadow-gold hover:shadow-[0_0_60px_-10px_rgba(217,178,90,0.7)]'
    : 'bg-white/5 text-ivory border border-gold-200/40 hover:border-gold-200/80'

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy, rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      className="inline-block"
      data-cursor={cursor}
    >
      <Tag
        {...props}
        className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm uppercase tracking-[0.25em] transition-all duration-500 ${base} ${className}`}
      >
        <span className="relative z-10 flex items-center gap-3">{children}</span>
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </Tag>
    </motion.div>
  )
}
