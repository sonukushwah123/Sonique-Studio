import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative pb-10 pt-20">
      <div className="container-x">
        <div className="hairline mb-12" />

        <div className="flex flex-col items-center gap-6 text-center">
          <div className="h-display gold-text text-5xl sm:text-7xl">Sonique Studio</div>
          <p className="max-w-xl text-sm text-ivory/60">
            A boutique cinematic studio for couples and brands who treat their story like cinema.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.3em] text-ivory/50">
            <span>© {new Date().getFullYear()} Sonique Studio</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span>Direction · Sonu Pal</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span className="inline-flex items-center gap-2">Crafted with <Heart size={11} className="text-gold-200" /> in Mumbai</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
