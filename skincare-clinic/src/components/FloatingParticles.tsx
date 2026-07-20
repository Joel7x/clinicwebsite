import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMemo } from 'react'

interface FloatingParticlesProps {
  count?: number
  colors?: string[]
  size?: 'small' | 'medium' | 'large'
  speed?: 'slow' | 'normal' | 'fast'
  className?: string
}

export default function FloatingParticles({
  count = 20,
  colors = ['#b76e79', '#d4a0a7', '#1a5276', '#2e86c1'],
  size = 'medium',
  speed = 'normal',
  className = '',
}: FloatingParticlesProps) {
  const reduced = useReducedMotion()

  const particles = useMemo(() => {
    const sizeMap = { small: [2, 6], medium: [4, 10], large: [6, 14] }
    const speedMap = { slow: [20, 40], normal: [10, 25], fast: [5, 15] }
    const [minSize, maxSize] = sizeMap[size]
    const [minDuration, maxDuration] = speedMap[speed]

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * (maxSize - minSize) + minSize,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * (maxDuration - minDuration) + minDuration,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.1,
    }))
  }, [count, colors, size, speed])

  if (reduced) return null

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            scale: [1, 1.2, 1],
            opacity: [particle.opacity, particle.opacity * 1.5, particle.opacity],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}
