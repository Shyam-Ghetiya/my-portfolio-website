import { motion } from 'framer-motion'
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react'
import { experience } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been building"
          subtitle="Hands-on engineering on a production platform serving real merchants."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-4 top-2 hidden h-full w-px origin-top bg-gradient-to-b from-indigo-500 via-fuchsia-500/60 to-transparent sm:block"
          />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="relative sm:pl-16"
            >
              {/* Node */}
              <motion.span
                variants={fadeUp}
                className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-glow sm:flex"
              >
                <Briefcase className="h-4 w-4 text-white" />
              </motion.span>

              <motion.div
                variants={fadeUp}
                className="card-glow glass rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="mt-1 text-sm font-semibold gradient-text">
                      {exp.company} — {exp.product}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-xs text-slate-400">
                    <span className="glass rounded-full px-3 py-1 font-medium text-emerald-200">
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{exp.summary}</p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {exp.highlights.map((h) => (
                    <motion.li
                      key={h}
                      variants={fadeUp}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                      <span>{h}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
