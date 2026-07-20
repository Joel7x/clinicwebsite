import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface AnimatedBackgroundProps {
  variant?: 'gradient' | 'mesh' | 'dots' | 'waves'
  className?: string
}

export default function AnimatedBackground({ variant = 'gradient', className = '' }: AnimatedBackgroundProps) {
  const reduced = useReducedMotion()

  if (variant === 'mesh') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {/* Animated gradient mesh */}
        {!reduced && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1/2 -left-1/2 w-full h-full"
              style={{
                background: 'radial-gradient(circle at center, rgba(183,110,121,0.3) 0%, transparent 70%)',
              }}
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [90, 0, 90],
                opacity: [0.4, 0.6, 0.4],
              }}
              transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
              className="absolute -bottom-1/2 -right-1/2 w-full h-full"
              style={{
                background: 'radial-gradient(circle at center, rgba(26,82,118,0.3) 0%, transparent 70%)',
              }}
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                x: [0, 100, 0],
                y: [0, -50, 0],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
              className="absolute top-1/4 right-1/4 w-96 h-96"
              style={{
                background: 'radial-gradient(circle at center, rgba(212,160,167,0.4) 0%, transparent 70%)',
              }}
            />
          </>
        )}
      </div>
    )
  }

  if (variant === 'dots') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(183,110,121,0.3) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        {!reduced && (
          <motion.div
            animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(26,82,118,0.4) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        )}
      </div>
    )
  }

  if (variant === 'waves') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {!reduced && (
          <>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  x: ['-100%', '100%'],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 20 + i * 5,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 3,
                }}
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(90deg, transparent, rgba(183,110,121,${0.1 + i * 0.05}), transparent)`,
                  transform: `translateY(${i * 30}%)`,
                }}
              />
            ))}
          </>
        )}
      </div>
    )
  }

  // Default gradient
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {!reduced && (
        <>
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(183,110,121,0.4) 0%, transparent 70%)',
            }}
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(26,82,118,0.3) 0%, transparent 70%)',
            }}
          />
        </>
      )}
    </div>
  )
}
