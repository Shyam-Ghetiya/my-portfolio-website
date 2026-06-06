import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Lightweight CSS/transform-based floating particles (no canvas — keeps it cheap & crisp).
export default function ParticleField({ count = 26, className = '' }) {
  const particles = useMemo(() => {
    // Deterministic pseudo-random so layout is stable between renders.
    let seed = 7
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    return Array.from({ length: count }).map((_, i) => {
      const size = 1 + rand() * 3.5
      return {
        id: i,
        size,
        left: rand() * 100,
        top: rand() * 100,
        delay: rand() * 6,
        duration: 7 + rand() * 9,
        drift: (rand() - 0.5) * 60,
        opacity: 0.15 + rand() * 0.5,
        hue: rand() > 0.5 ? '#818cf8' : rand() > 0.5 ? '#e879f9' : '#67e8f9',
      }
    })
  }, [count])

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.hue,
            boxShadow: `0 0 ${p.size * 4}px ${p.hue}`,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, p.drift, 0],
            opacity: [p.opacity * 0.5, p.opacity, p.opacity * 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
