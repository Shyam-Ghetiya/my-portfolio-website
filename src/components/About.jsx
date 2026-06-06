import { motion } from 'framer-motion'
import { Server, Brain, Code2, CheckCircle2 } from 'lucide-react'
import { about } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const focusCards = [
  {
    icon: Server,
    title: 'Backend & Systems',
    text: 'Production-grade services, integrations, and APIs built to scale.',
    color: 'text-indigo-300',
  },
  {
    icon: Brain,
    title: 'AI Applications',
    text: 'RAG pipelines, LangGraph agents, and MCP-powered tooling.',
    color: 'text-fuchsia-300',
  },
  {
    icon: Code2,
    title: 'Strong Foundations',
    text: 'DSA, OOP, DBMS, OS and REST inform every decision.',
    color: 'text-cyan-300',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering software that scales"
          subtitle={about.intro}
        />

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-5">
          {/* Narrative */}
          <motion.div
            variants={staggerContainer(0.15)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-5 lg:col-span-3"
          >
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className="text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {p}
              </motion.p>
            ))}

            <motion.ul variants={fadeUp} className="grid gap-3 pt-2 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Focus cards */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-4 lg:col-span-2"
          >
            {focusCards.map(({ icon: Icon, title, text, color }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="card-glow glass rounded-2xl p-5 transition-shadow hover:shadow-card"
              >
                <div className="flex items-start gap-4">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 ${color}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
