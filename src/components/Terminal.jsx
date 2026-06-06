import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Terminal as TerminalIcon } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

// Scripted terminal session: command lines that "type", then their output.
const script = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'shyam_ghetiya — Software Engineer' },
  { type: 'cmd', text: 'cat focus.txt' },
  { type: 'out', text: 'Backend • Full Stack • AI Applications • Cloud' },
  { type: 'cmd', text: 'node fetch-stats.js' },
  { type: 'out', text: '✓ 1500+ problems solved across CF / LeetCode / CodeChef' },
  { type: 'out', text: '✓ LeetCode Knight (1907) · CF Specialist (1417) · CC 3★ (1649)' },
  { type: 'cmd', text: 'echo $CURRENT_ROLE' },
  { type: 'out', text: 'SWE Intern @ FLITS — Shopify Loyalty & Store Credit Platform' },
  { type: 'cmd', text: 'git log --oneline -1' },
  { type: 'out', text: 'feat: ship scalable, well-tested software 🚀' },
]

function useTypedScript(active) {
  const [lines, setLines] = useState([])
  const [current, setCurrent] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!active) return
    let cancelled = false
    let step = 0
    let timeouts = []

    const run = () => {
      if (cancelled || step >= script.length) {
        if (!cancelled) setDone(true)
        return
      }
      const entry = script[step]
      if (entry.type === 'out') {
        setLines((l) => [...l, entry])
        step += 1
        timeouts.push(setTimeout(run, 300))
        return
      }
      // typed command
      let i = 0
      const typeChar = () => {
        if (cancelled) return
        setCurrent(entry.text.slice(0, i))
        i += 1
        if (i <= entry.text.length) {
          timeouts.push(setTimeout(typeChar, 45))
        } else {
          setLines((l) => [...l, entry])
          setCurrent('')
          step += 1
          timeouts.push(setTimeout(run, 350))
        }
      }
      typeChar()
    }

    timeouts.push(setTimeout(run, 400))
    return () => {
      cancelled = true
      timeouts.forEach(clearTimeout)
    }
  }, [active])

  return { lines, current, done }
}

export default function Terminal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const { lines, current, done } = useTypedScript(inView)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [lines, current])

  return (
    <section className="section-padding relative py-24 sm:py-32" ref={ref}>
      <div className="container-max">
        <SectionHeading
          eyebrow="Live Terminal"
          title="A peek under the hood"
          subtitle="A quick scripted session — because every engineer lives in the terminal."
        />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="card-glow glass-strong mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl shadow-card"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 flex items-center gap-2 font-mono text-xs text-slate-400">
              <TerminalIcon className="h-3.5 w-3.5" />
              shyam@portfolio: ~
            </span>
          </div>

          {/* Body */}
          <div
            ref={scrollRef}
            className="h-80 overflow-y-auto bg-black/30 p-5 font-mono text-sm leading-relaxed"
          >
            {lines.map((line, i) =>
              line.type === 'cmd' ? (
                <div key={i} className="flex gap-2">
                  <span className="shrink-0 text-emerald-400">➜</span>
                  <span className="shrink-0 text-cyan-400">~</span>
                  <span className="text-slate-100">{line.text}</span>
                </div>
              ) : (
                <div key={i} className="pl-6 text-slate-400">
                  {line.text}
                </div>
              )
            )}

            {/* Currently typing line */}
            {current && (
              <div className="flex gap-2">
                <span className="shrink-0 text-emerald-400">➜</span>
                <span className="shrink-0 text-cyan-400">~</span>
                <span className="text-slate-100">{current}</span>
                <span className="inline-block h-5 w-2 animate-blink bg-cyan-300" />
              </div>
            )}

            {/* Idle prompt after script completes */}
            {done && (
              <div className="flex gap-2">
                <span className="shrink-0 text-emerald-400">➜</span>
                <span className="shrink-0 text-cyan-400">~</span>
                <span className="inline-block h-5 w-2 animate-blink bg-cyan-300" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
