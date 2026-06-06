import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, ArrowUpRight, X, Sparkles } from 'lucide-react'
import { projects } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { staggerContainer, viewportOnce, easeOutExpo } from '../lib/motion'

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
}

// Decorative "image" — animated gradient panel with the project emoji & faux code lines.
function ProjectVisual({ project }) {
  return (
    <div
      className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
    >
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
      <motion.div
        className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-2xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="relative text-6xl drop-shadow-lg">{project.emoji}</span>
      <div className="absolute bottom-3 left-4 right-4 flex gap-1.5 opacity-70">
        <span className="h-1.5 w-12 rounded-full bg-white/40" />
        <span className="h-1.5 w-8 rounded-full bg-white/30" />
        <span className="h-1.5 w-16 rounded-full bg-white/20" />
      </div>
    </div>
  )
}

function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      variants={card}
      whileHover={{ y: -8 }}
      className="card-glow group glass flex flex-col overflow-hidden rounded-2xl transition-shadow hover:shadow-card"
    >
      <button onClick={onOpen} className="text-left" aria-label={`View ${project.name} details`}>
        <ProjectVisual project={project} />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-white">{project.name}</h3>
          <button
            onClick={onOpen}
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="Open details"
          >
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.blurb}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-400">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <Github className="h-4 w-4" /> Code
          </a>
          <button
            onClick={onOpen}
            className="ml-auto text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
          >
            Details →
          </button>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: easeOutExpo }}
        className="glass-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-glow-lg ring-1 ring-white/10"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <ProjectVisual project={project} />

        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-bold text-white">{project.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.description}
          </p>

          <h4 className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-fuchsia-400" /> Key Features
          </h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400" />
                {f}
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-sm font-semibold text-white">Tech Stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
            >
              <Github className="h-4 w-4" /> View Code
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of projects spanning AI, full-stack web, databases and systems."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {projects.map((p) => (
            <ProjectCard key={p.name} project={p} onOpen={() => setActive(p)} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
