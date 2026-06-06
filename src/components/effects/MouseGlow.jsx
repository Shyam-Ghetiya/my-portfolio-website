import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// A large radial glow that smoothly follows the cursor across the whole page.
export default function MouseGlow() {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 120, damping: 30, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 120, damping: 30, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const move = (e) => {
      x.set(e.clientX - 300)
      y.set(e.clientY - 300)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-0 hidden h-[600px] w-[600px] rounded-full md:block"
      style={{
        x: sx,
        y: sy,
        background:
          'radial-gradient(circle, rgba(99,102,241,0.16) 0%, rgba(168,85,247,0.08) 40%, transparent 70%)',
        filter: 'blur(20px)',
      }}
    />
  )
}
