import { motion } from 'framer-motion'
import { Trophy, Swords, ChefHat, Target, Medal, Award, Code2, ArrowUpRight } from 'lucide-react'
import { achievements } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import { staggerContainer, viewportOnce, easeOutExpo } from '../lib/motion'

const iconMap = { Trophy, Swords, ChefHat, Target, Medal, Award, Code2 }

const card = {
  hidden: { opacity: 0, y: 30, rotateX: -8 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: easeOutExpo } },
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="Achievements"
          title="Competitive milestones"
          subtitle="Proof of consistent problem-solving and a competitive engineering mindset."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="perspective mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {achievements.map((a) => {
            const Icon = iconMap[a.icon] || Trophy
            const Comp = a.url ? motion.a : motion.div
            const linkProps = a.url
              ? { href: a.url, target: '_blank', rel: 'noopener noreferrer' }
              : {}
            return (
              <Comp
                key={a.title}
                {...linkProps}
                variants={card}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`card-glow group glass relative block overflow-hidden rounded-2xl p-6 ring-1 ${a.ring} transition-shadow hover:shadow-card ${
                  a.url ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <motion.span
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 ${a.color}`}
                  >
                    <Icon className="h-7 w-7" />
                  </motion.span>
                  <div className="flex-1">
                    <h3 className="font-bold text-white">{a.title}</h3>
                    <p className="mt-0.5 text-sm text-slate-400">{a.detail}</p>
                  </div>
                  {a.url && (
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition-all group-hover:rotate-45 group-hover:text-white" />
                  )}
                </div>
                <div className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-white/5 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
              </Comp>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
