import { useEffect, useRef } from 'react'
import { useIsTouch } from '../../hooks/useMediaQuery'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)
  const isTouch = useIsTouch()

  useEffect(() => {
    if (isTouch) return
    const state = { x: 0, y: 0, tx: 0, ty: 0, scale: 1, ts: 1 }
    const onMove = (e) => { state.tx = e.clientX; state.ty = e.clientY }
    const onDown = () => (state.ts = 0.7)
    const onUp   = () => (state.ts = 1)

    const onOver = (e) => {
      const t = e.target.closest('[data-cursor]')
      if (t) {
        const text = t.getAttribute('data-cursor')
        if (label.current) {
          label.current.textContent = text || ''
          label.current.style.opacity = text ? '1' : '0'
        }
        state.ts = text ? 2.6 : 1.6
        ring.current?.classList.add('mix-blend-difference')
      } else {
        if (label.current) { label.current.textContent = ''; label.current.style.opacity = '0' }
        state.ts = 1
        ring.current?.classList.remove('mix-blend-difference')
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseover', onOver)

    let raf
    const tick = () => {
      state.x += (state.tx - state.x) * 0.22
      state.y += (state.ty - state.y) * 0.22
      state.scale += (state.ts - state.scale) * 0.18
      if (dot.current) dot.current.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) translate(-50%, -50%)`
      if (ring.current) ring.current.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%) scale(${state.scale})`
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseover', onOver)
    }
  }, [isTouch])

  if (isTouch) return null

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-10 w-10 rounded-full border border-gold-200/70 shadow-gold-soft transition-[border-color,opacity] duration-300"
        style={{ willChange: 'transform' }}
      >
        <span
          ref={label}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-ivory/90 opacity-0 transition-opacity"
        />
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-gold-200"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}
