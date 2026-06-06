import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Instagram, ArrowUp } from 'lucide-react'
import { profile, navLinks } from '../data/portfolio'
import { gmailComposeUrl } from '../lib/links'

export default function Footer() {
  const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="section-padding relative border-t border-white/10 py-12">
      <div className="container-max">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          {/* Brand */}
          <div className="max-w-sm">
            <button onClick={() => go('#home')} className="flex items-center justify-center gap-2.5 md:justify-start">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 font-mono text-sm font-bold text-white">
                SG
              </span>
              <span className="text-sm font-semibold text-white">Shyam Ghetiya</span>
            </button>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {profile.tagline}
            </p>
          </div>

          {/* Quick links */}
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="text-slate-400 transition-colors hover:text-white"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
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
                whileHover={{ y: -3, scale: 1.1 }}
                className="glass flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Shyam Ghetiya. Crafted with React, Tailwind & Framer Motion.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
