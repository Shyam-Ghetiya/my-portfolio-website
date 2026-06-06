import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, Send, CheckCircle2, Loader2 } from 'lucide-react'
import { profile } from '../data/portfolio'
import { gmailComposeUrl } from '../lib/links'
import SectionHeading from './ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const fields = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', type: 'text', placeholder: "What's this about?" },
]

const contactChannels = [
  { icon: Mail, label: 'Email', value: profile.email, href: gmailComposeUrl() },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: Github, label: 'GitHub', value: '@Shyam-Ghetiya', href: profile.links.github },
  { icon: Linkedin, label: 'LinkedIn', value: 'shyam-ghetiya', href: profile.links.linkedin },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Open Gmail's web compose, pre-filled — reliable without a desktop mail client.
    setTimeout(() => {
      const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      const subject = form.subject || 'Portfolio enquiry'
      window.open(gmailComposeUrl(subject, body), '_blank', 'noopener')
      setStatus('sent')
      setTimeout(() => {
        setStatus('idle')
        setForm({ name: '', email: '', subject: '', message: '' })
      }, 3500)
    }, 900)
  }

  return (
    <section id="contact" className="section-padding relative py-24 sm:py-32">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          subtitle="Have a role, a project, or just want to say hi? My inbox is always open."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Info column */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-4 lg:col-span-2"
          >
            <motion.p variants={fadeUp} className="text-pretty leading-relaxed text-slate-300">
              I'm currently open to Software Engineering opportunities. Reach out through the form
              or any of the channels below — I usually reply within a day.
            </motion.p>

            {contactChannels.map(({ icon: Icon, label, value, href }) => (
              <motion.a
                key={label}
                variants={fadeUp}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="card-glow glass flex items-center gap-4 rounded-xl p-4 transition-shadow hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-indigo-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                  <p className="text-sm font-medium text-white">{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Form column */}
          <motion.form
            onSubmit={handleSubmit}
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="card-glow glass relative space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <motion.div
                  key={field.name}
                  variants={fadeUp}
                  className={field.name === 'subject' ? 'sm:col-span-2' : ''}
                >
                  <label
                    htmlFor={field.name}
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    required
                    value={form[field.name]}
                    onChange={update}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-indigo-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-indigo-500/30"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp}>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={update}
                placeholder="Tell me a little about what you have in mind…"
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-indigo-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-indigo-500/30"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <button
                type="submit"
                disabled={status !== 'idle'}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-90"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === 'idle' && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="h-4 w-4" /> Send Message
                    </motion.span>
                  )}
                  {status === 'sending' && (
                    <motion.span
                      key="sending"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="h-4 w-4 animate-spin" /> Opening Gmail…
                    </motion.span>
                  )}
                  {status === 'sent' && (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Ready to send — thank you!
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>

            {/* Success ripple */}
            <AnimatePresence>
              {status === 'sent' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0.6 }}
                  animate={{ scale: 3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="pointer-events-none absolute bottom-8 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-emerald-400/30"
                />
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
