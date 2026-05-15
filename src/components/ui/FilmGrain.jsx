export default function FilmGrain() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[60] bg-noise opacity-[0.07] mix-blend-overlay" />
      <div className="pointer-events-none fixed inset-0 z-[59] [background:repeating-linear-gradient(0deg,rgba(0,0,0,0.18)_0_2px,transparent_2px_4px)] opacity-[0.05]" />
      <div className="pointer-events-none fixed inset-0 z-[58] [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
    </>
  )
}
