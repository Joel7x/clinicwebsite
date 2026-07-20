import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface SectionDividerProps {
  variant?: 'wave' | 'gradient' | 'dots' | 'line'
  color?: string
  height?: number
}

export default function SectionDivider({ 
  variant = 'wave', 
  color = '#b76e79',
  height = 80,
}: SectionDividerProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()

  if (variant === 'wave') {
    return (
      <div ref={ref} className="relative overflow-hidden" style={{ height }}>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,0 C300,80 600,80 900,30 L1200,50 L1200,120 L0,120 Z"
            fill={color}
            fillOpacity="0.1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
          <motion.path
            d="M0,30 C300,90 600,40 900,70 L1200,40 L1200,120 L0,120 Z"
            fill={color}
            fillOpacity="0.05"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 2.5, ease: 'easeInOut', delay: 0.3 }}
          />
        </svg>
        {!reduced && (
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}20, transparent)`,
            }}
          />
        )}
      </div>
    )
  }

  if (variant === 'gradient') {
    return (
      <motion.div
        ref={ref}
        className="relative overflow-hidden"
        style={{ height }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${color}30 50%, transparent 100%)`,
          }}
          animate={reduced ? {} : {
            backgroundPosition: ['0% 50%', '100% 50%'],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    )
  }

  if (variant === 'dots') {
    return (
      <div ref={ref} className="flex items-center justify-center gap-2 py-8">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: i === 2 ? 8 : 4,
              height: i === 2 ? 8 : 4,
              backgroundColor: color,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 0.6 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          />
        ))}
      </div>
    )
  }

  // Default: line
  return (
    <div ref={ref} className="flex items-center justify-center py-8">
      <motion.div
        className="h-0.5 rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          width: 200,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 0.5 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </div>
  )
}
