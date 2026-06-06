import { motion } from 'framer-motion'

// Global animated backdrop: deep gradient, slow drifting orbs, subtle grid + vignette.
export default function Background() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* Animated gradient base */}
      <div
        className="absolute inset-0 opacity-[0.55] animate-gradient-shift"
        style={{
          background:
            'linear-gradient(120deg, #05060a 0%, #0a0b16 30%, #0b0a1a 55%, #070912 80%, #05060a 100%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Drifting color orbs */}
      <motion.div
        className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(79,70,229,0.28), transparent 60%)',
          filter: 'blur(40px)',
        }}
        animate={{ x: [0, 80, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-12rem] top-1/4 h-[34rem] w-[34rem] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.22), transparent 60%)',
          filter: 'blur(40px)',
        }}
        animate={{ x: [0, -70, 0], y: [0, 80, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.16), transparent 60%)',
          filter: 'blur(40px)',
        }}
        animate={{ x: [0, 60, 0], y: [0, -60, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.5] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />

      {/* Vignette + noise */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#05060a_100%)]" />
    </div>
  )
}
