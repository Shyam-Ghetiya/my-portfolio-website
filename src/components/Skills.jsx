import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { staggerContainer, viewportOnce, easeOutExpo } from '../lib/motion'

const card = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: easeOutExpo } },
}

const chip = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: easeOutExpo } },
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="A versatile, modern toolkit"
          subtitle="From low-level fundamentals to AI tooling and cloud — the stack I build with."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={card}
              whileHover={{ y: -6 }}
              className="card-glow group glass relative overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-card"
            >
              {/* Accent wash */}
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${group.accent} opacity-60 blur-2xl transition-opacity group-hover:opacity-100`}
              />

              <h3 className="relative flex items-center gap-2 text-base font-semibold text-white">
                <span className="h-4 w-1 rounded-full bg-gradient-to-b from-indigo-400 to-fuchsia-400" />
                {group.title}
              </h3>

              <motion.div
                variants={staggerContainer(0.05)}
                className="relative mt-5 flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={chip}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="cursor-default rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
