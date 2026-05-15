import { useEffect, useRef } from 'react'

export default function useMousePosition() {
  const pos = useRef({ x: 0.5, y: 0.5, raw: { x: 0, y: 0 } })
  useEffect(() => {
    const onMove = (e) => {
      pos.current.raw.x = e.clientX
      pos.current.raw.y = e.clientY
      pos.current.x = e.clientX / window.innerWidth
      pos.current.y = e.clientY / window.innerHeight
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return pos
}
