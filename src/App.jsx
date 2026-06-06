import { useState } from 'react'
import { motion } from 'framer-motion'

import Background from './components/effects/Background'
import MouseGlow from './components/effects/MouseGlow'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Navbar from './components/Navbar'
import CommandPalette from './components/CommandPalette'

import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Terminal from './components/Terminal'
import Achievements from './components/Achievements'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  return (
    <>
      <Background />
      <MouseGlow />
      <ScrollProgress />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />

      {/* Page-load transition */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <Hero />
        <About />
        <Stats />
        <Experience />
        <Skills />
        <Projects />
        <Terminal />
        <Achievements />
        <CodingProfiles />
        <Contact />
        <Footer />
      </motion.main>

      <BackToTop />
    </>
  )
}
