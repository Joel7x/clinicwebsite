import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import type { ReactNode } from 'react'

interface EnhancedCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
  intensity?: 'low' | 'medium' | 'high'
  enable3D?: boolean
}

export default function EnhancedCard({
  children,
  className = '',
  glowColor = '#b76e79',
  intensity = 'medium',
  enable3D = true,
}: EnhancedCardProps) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const springConfig = { stiffness: 150, damping: 15 }
  const rotateX = useSpring(useTransform(y, [0, 1], [5, -5]), springConfig)
  const rotateY = useSpring(useTransform(x, [0, 1], [-5, 5]), springConfig)
  const scale = useSpring(1, springConfig)

  const glowIntensity = intensity === 'low' ? 0.15 : intensity === 'medium' ? 0.25 : 0.35

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !enable3D) return
    const rect = e.currentTarget.getBoundingClientRect()
    const xPos = (e.clientX - rect.left) / rect.width
    const yPos = (e.clientY - rect.top) / rect.height
    x.set(xPos)
    y.set(yPos)
  }

  const handleMouseEnter = () => {
    if (!reduced && enable3D) {
      scale.set(1.03)
    }
  }

  const handleMouseLeave = () => {
    if (!reduced && enable3D) {
      x.set(0.5)
      y.set(0.5)
      scale.set(1)
    }
  }

  if (reduced || !enable3D) {
    return (
      <motion.div
        className={`relative ${className}`}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`relative ${className}`}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute -inset-1 rounded-inherit opacity-0 blur-xl transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${x.get() * 100}% ${y.get() * 100}%, ${glowColor}${Math.round(glowIntensity * 255).toString(16).padStart(2, '0')}, transparent)`,
        }}
        whileHover={{ opacity: 1 }}
      />

      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 rounded-inherit opacity-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${x.get() * 100}% ${y.get() * 100}%, rgba(255,255,255,0.1), transparent 40%)`,
        }}
        whileHover={{ opacity: 1 }}
      />

      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
    </motion.div>
  )
}
