import { useEffect, useState } from 'react'
import useLenis from './hooks/useLenis'
import Loader from './components/ui/Loader'
import CustomCursor from './components/ui/CustomCursor'
import FilmGrain from './components/ui/FilmGrain'
import MouseLight from './components/ui/MouseLight'
import Navbar from './components/ui/Navbar'

import Hero from './components/sections/Hero'
import About from './components/sections/About'
import LoveStory from './components/sections/LoveStory'
import Services from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import Showreel from './components/sections/Showreel'
import Quotes from './components/sections/Quotes'
import Stats from './components/sections/Stats'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  useLenis()

  useEffect(() => {
    if (!ready && window.__lenis) window.__lenis.stop()
    if (ready && window.__lenis) window.__lenis.start()
  }, [ready])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <CustomCursor />
      <FilmGrain />
      <MouseLight />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <LoveStory />
        <Services />
        <Portfolio />
        <Showreel />
        <Quotes />
        <Stats />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
