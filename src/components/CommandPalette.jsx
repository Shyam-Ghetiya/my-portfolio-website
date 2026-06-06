import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search,
  Home,
  User,
  Briefcase,
  Layers,
  FolderGit2,
  Trophy,
  Mail,
  Github,
  Linkedin,
  Download,
  CornerDownLeft,
} from 'lucide-react'
import { profile } from '../data/portfolio'
import { gmailComposeUrl } from '../lib/links'

const iconMap = { Home, User, Briefcase, Layers, FolderGit2, Trophy, Mail, Github, Linkedin, Download }

const commands = [
  { id: 'home', label: 'Go to Home', icon: 'Home', type: 'scroll', target: '#home' },
  { id: 'about', label: 'Go to About', icon: 'User', type: 'scroll', target: '#about' },
  { id: 'experience', label: 'Go to Experience', icon: 'Briefcase', type: 'scroll', target: '#experience' },
  { id: 'skills', label: 'Go to Skills', icon: 'Layers', type: 'scroll', target: '#skills' },
  { id: 'projects', label: 'Go to Projects', icon: 'FolderGit2', type: 'scroll', target: '#projects' },
  { id: 'achievements', label: 'Go to Achievements', icon: 'Trophy', type: 'scroll', target: '#achievements' },
  { id: 'contact', label: 'Go to Contact', icon: 'Mail', type: 'scroll', target: '#contact' },
  { id: 'resume', label: 'Download Resume', icon: 'Download', type: 'link', target: profile.links.resume },
  { id: 'github', label: 'Open GitHub', icon: 'Github', type: 'external', target: profile.links.github },
  { id: 'linkedin', label: 'Open LinkedIn', icon: 'Linkedin', type: 'external', target: profile.links.linkedin },
  { id: 'email', label: 'Send an Email', icon: 'Mail', type: 'external', target: gmailComposeUrl() },
]

export default function CommandPalette({ open, setOpen }) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef(null)

  // Global keyboard shortcut: ⌘K / Ctrl+K toggles, Esc closes.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => c.label.toLowerCase().includes(q))
  }, [query])

  const run = (cmd) => {
    if (!cmd) return
    setOpen(false)
    if (cmd.type === 'scroll') {
      document.querySelector(cmd.target)?.scrollIntoView({ behavior: 'smooth' })
    } else if (cmd.type === 'link') {
      const a = document.createElement('a')
      a.href = cmd.target
      a.download = ''
      a.click()
    } else {
      window.open(cmd.target, '_blank', 'noopener')
    }
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => (c + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => (c - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(filtered[cursor])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[18vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative w-full max-w-xl overflow-hidden rounded-2xl shadow-glow-lg ring-1 ring-white/10"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCursor(0)
                }}
                onKeyDown={onKeyDown}
                placeholder="Jump to a section or link…"
                className="w-full bg-transparent py-4 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-slate-500">No results found.</li>
              )}
              {filtered.map((cmd, i) => {
                const Icon = iconMap[cmd.icon] || Home
                return (
                  <li key={cmd.id}>
                    <button
                      onMouseEnter={() => setCursor(i)}
                      onClick={() => run(cmd)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        cursor === i ? 'bg-white/10 text-white' : 'text-slate-300'
                      }`}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1">{cmd.label}</span>
                      {cursor === i && <CornerDownLeft className="h-3.5 w-3.5 text-slate-500" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
