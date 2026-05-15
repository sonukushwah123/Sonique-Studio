import { useEffect, useRef } from 'react'
import { useIsTouch } from '../../hooks/useMediaQuery'

export default function MouseLight() {
  const ref = useRef(null)
  const touch = useIsTouch()
  useEffect(() => {
    if (touch) return
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2
    let x = tx, y = ty, raf
    const onMove = (e) => { tx = e.clientX; ty = e.clientY }
    const tick = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      if (ref.current) {
        ref.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(244,230,190,0.10), rgba(217,178,90,0.04) 35%, transparent 60%)`
      }
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    tick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', onMove) }
  }, [touch])
  if (touch) return null
  return <div ref={ref} className="pointer-events-none fixed inset-0 z-[5] mix-blend-screen" />
}
