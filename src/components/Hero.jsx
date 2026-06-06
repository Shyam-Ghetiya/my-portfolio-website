import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FolderGit2, Mail, Github, Linkedin, Instagram, ArrowDown, Sparkles, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import ParticleField from './effects/ParticleField'
import MagneticButton from './ui/MagneticButton'
import { gmailComposeUrl } from '../lib/links'

// Typewriter effect that cycles through the role list.
function useTypewriter(words, { typeSpeed = 90, deleteSpeed = 45, pause = 1500 } = {}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
          )
        },
        deleting ? deleteSpeed : typeSpeed
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  return text
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

// Per-letter reveal for the name.
const nameContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.25 } },
}
const letter = {
  hidden: { opacity: 0, y: 44, rotateX: -90 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
}

// Animated, hoverable name rendered character-by-character.
function AnimatedName({ text }) {
  return (
    <motion.span
      variants={nameContainer}
      aria-label={text}
      className="gradient-text-animated inline-block"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          variants={letter}
          whileHover={{ y: -8, scale: 1.08 }}
          className="inline-block"
          style={{ whiteSpace: 'pre' }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function Hero() {
  const role = useTypewriter(['Software Engineer'])

  const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-28 pb-20 sm:px-8"
    >
      <ParticleField count={30} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-max relative z-10 flex flex-col items-center text-center"
      >
        {/* Availability badge */}
        <motion.div variants={item}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Software Engineering opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="perspective mt-7 text-balance text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          <span className="mb-2 block text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Hi, I'm
          </span>
          <AnimatedName text="Shyam Ghetiya" />
        </motion.h1>

        {/* Location */}
        <motion.div
          variants={item}
          className="mt-4 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-400 sm:text-base"
        >
          <MapPin className="h-4 w-4 text-indigo-400" />
          {profile.location}
        </motion.div>

        {/* Animated role */}
        <motion.div
          variants={item}
          className="mt-5 flex h-9 items-center justify-center text-xl font-semibold text-slate-300 sm:text-2xl md:text-3xl"
        >
          <Sparkles className="mr-2 h-5 w-5 text-fuchsia-400" />
          <span className="font-mono text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">
            {role}
          </span>
          <span className="ml-0.5 inline-block h-7 w-[3px] animate-blink bg-cyan-300 sm:h-8" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <MagneticButton
            as="a"
            href={profile.links.resume}
            download
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow"
          >
            <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            Download Resume
          </MagneticButton>

          <MagneticButton
            as="button"
            onClick={() => scrollTo('#projects')}
            className="glass-strong inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <FolderGit2 className="h-4 w-4" />
            View Projects
          </MagneticButton>

          <MagneticButton
            as="button"
            onClick={() => scrollTo('#contact')}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </MagneticButton>
        </motion.div>

        {/* Socials */}
        <motion.div variants={item} className="mt-10 flex items-center gap-3">
          {[
            { icon: Linkedin, href: profile.links.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: gmailComposeUrl(), label: 'Email' },
            { icon: Github, href: profile.links.github, label: 'GitHub' },
            { icon: Instagram, href: profile.links.instagram, label: 'Instagram' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.12, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="glass flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 transition-colors hover:text-white hover:shadow-glow"
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo('#about')}
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500 hover:text-slate-300"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  )
}
