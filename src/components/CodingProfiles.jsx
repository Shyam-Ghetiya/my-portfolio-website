import { motion } from 'framer-motion'
import { Github, Linkedin, Code2, Cpu, ChefHat, Braces, Mail, Instagram, ArrowUpRight } from 'lucide-react'
import { competitiveProfiles, socialProfiles } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { staggerContainer, viewportOnce, easeOutExpo } from '../lib/motion'

const iconMap = { Github, Linkedin, Code2, Cpu, ChefHat, Braces, Mail, Instagram }

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOutExpo } },
}

function ProfileGrid({ label, profiles }) {
  return (
    <div>
      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5 }}
        className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400"
      >
        <span className="h-px w-8 bg-gradient-to-r from-indigo-400 to-fuchsia-400" />
        {label}
      </motion.h3>

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {profiles.map((p) => {
          const Icon = iconMap[p.icon] || Code2
          return (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={card}
              whileHover={{ y: -6 }}
              className="card-glow group glass relative flex items-center gap-4 overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-card"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
              />
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white">
                <Icon className="h-6 w-6" />
              </span>
              <div className="relative flex-1 min-w-0">
                <h4 className="font-semibold text-white">{p.name}</h4>
                <p className="truncate text-xs text-slate-400">{p.handle}</p>
                <p className="mt-0.5 text-xs text-slate-500">{p.stat}</p>
              </div>
              <ArrowUpRight className="relative h-5 w-5 shrink-0 text-slate-500 transition-all group-hover:rotate-45 group-hover:text-white" />
            </motion.a>
          )
        })}
      </motion.div>
    </div>
  )
}

export default function CodingProfiles() {
  return (
    <section className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="Profiles"
          title="Find me across the web"
          subtitle="Where I compete, collaborate, build and connect."
        />

        <div className="mt-16 space-y-14">
          <ProfileGrid label="Competitive Programming" profiles={competitiveProfiles} />
          <ProfileGrid label="Connect With Me" profiles={socialProfiles} />
        </div>
      </div>
    </section>
  )
}
