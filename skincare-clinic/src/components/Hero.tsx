import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Calendar, ChevronDown, Shield, Award, Users, Sparkles } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const features = [
  { icon: Award, text: 'Experienced Dermatologist' },
  { icon: Sparkles, text: 'Advanced Skin Treatments' },
  { icon: Users, text: 'Personalized Care' },
  { icon: Shield, text: 'Safe & FDA Approved' },
]

// Typewriter phrases (mod #6)
const rotatingPhrases = [
  'Acne Specialist',
  'Laser Expert',
  'Hair Restoration',
  'Anti-Aging Pro',
  'Skin Brightening',
  'Cosmetic Dermatology',
]

function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      setDisplayed(rotatingPhrases[0])
      return
    }
    const phrase = rotatingPhrases[phraseIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < phrase.length) {
      timeout = setTimeout(() => setDisplayed(phrase.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setPhraseIndex((i) => (i + 1) % rotatingPhrases.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, phraseIndex, reduced])

  return (
    <span className="inline-block min-w-[4px]" style={{ color: '#d4a0a7' }}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.7, repeat: Infinity, repeatType: 'reverse' }}
        className="inline-block w-0.5 h-5 align-middle ml-0.5 rounded-full bg-rose-300"
      />
    </span>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)

  // Parallax mouse tracking (mod #12)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })
  const orb1X = useTransform(springX, [-1, 1], [-30, 30])
  const orb1Y = useTransform(springY, [-1, 1], [-20, 20])
  const orb2X = useTransform(springX, [-1, 1], [20, -20])
  const orb2Y = useTransform(springY, [-1, 1], [15, -15])

  useEffect(() => {
    if (reduced) return
    const onMove = (e: MouseEvent) => {
      const rect = heroRef.current?.getBoundingClientRect()
      if (!rect) return
      mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2)
      mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced, mouseX, mouseY])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-24 px-4 sm:px-6"
      style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 30%, #1a5276 65%, #1e6f8a 100%)' }}
    >
      {/* Noise texture overlay (mod #8) */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      {/* Animated background orbs with parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={reduced ? {} : { scale: [1, 1.15, 1], opacity: [0.15, 0.22, 0.15] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full animate-blob"
          style={{
            background: 'radial-gradient(circle, rgba(183,110,121,0.3) 0%, transparent 70%)',
            x: orb1X,
            y: orb1Y,
          }}
        />
        <motion.div
          animate={reduced ? {} : { scale: [1.2, 1, 1.2], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full animate-blob"
          style={{
            background: 'radial-gradient(circle, rgba(46,134,193,0.25) 0%, transparent 70%)',
            x: orb2X,
            y: orb2Y,
            animationDelay: '2s',
          }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating particles */}
        {!reduced && [...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full animate-glow-pulse"
            style={{
              width: `${4 + (i % 4) * 3}px`,
              height: `${4 + (i % 4) * 3}px`,
              top: `${15 + i * 7}%`,
              left: `${8 + i * 8}%`,
              background: i % 2 === 0 
                ? 'radial-gradient(circle, rgba(183,110,121,0.6), transparent)'
                : 'radial-gradient(circle, rgba(46,134,193,0.5), transparent)',
              boxShadow: i % 2 === 0
                ? '0 0 20px rgba(183,110,121,0.4)'
                : '0 0 20px rgba(46,134,193,0.4)',
            }}
            animate={{ 
              y: [-15, 15, -15], 
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{ 
              duration: 4 + i * 0.5, 
              repeat: Infinity, 
              ease: 'easeInOut', 
              delay: i * 0.3 
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="container-custom relative z-10 pt-10 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left content */}
          <div className="text-white">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest"
              style={{ background: 'rgba(183,110,121,0.2)', border: '1px solid rgba(183,110,121,0.4)', color: '#d4a0a7' }}
            >
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
              Premium Dermatology Care
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-3"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                textShadow: '0 4px 30px rgba(0, 0, 0, 0.4)',
              }}
            >
              <span className="text-white">
                Healthy Skin.{' '}
              </span>
              <span
                className="block text-gradient-animated"
              >
                Timeless
              </span>
              <span className="text-white">
                Confidence.
              </span>
            </motion.h1>

            {/* Typewriter (mod #6) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-white/60 mb-2 font-medium"
            >
              Dr. Rajesh · <Typewriter />
            </motion.div>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="text-sm sm:text-base text-white/65 leading-relaxed mb-6 sm:mb-8 max-w-lg"
            >
              Expert dermatology and advanced skin treatments by{' '}
              <span className="text-rose-300 font-semibold">Dr. Rajesh</span>.
              Personalized care for your skin's health and beauty.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.button 
                onClick={() => scrollTo('appointment')} 
                className="btn-primary text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </motion.button>
              <motion.button 
                onClick={() => scrollTo('services')} 
                className="btn-secondary text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Treatments
              </motion.button>
            </motion.div>

            {/* Feature badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {features.map((feat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + i * 0.1 }}
                  className="flex items-center gap-2 glass rounded-xl px-3 py-2.5"
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(183,110,121,0.3)' }}
                  >
                    <feat.icon className="w-3.5 h-3.5 text-rose-300" />
                  </div>
                  <span className="text-white/90 text-xs font-medium">{feat.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — floating glass card */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
              className="relative z-10 rounded-3xl overflow-hidden animate-float"
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.15)',
                boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
              }}
            >
              <div
                className="w-full h-80 flex flex-col items-center justify-center gap-4 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(183,110,121,0.2), rgba(26,82,118,0.3))' }}
              >
                {/* Clip-path image reveal (mod #7) */}
                <motion.div
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)' }}
                  transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white/30"
                    style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}>
                    <img
                      src="/doctor-new.png"
                      alt="Dr. Rajesh"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                      Dr. Rajesh
                    </p>
                    <p className="text-rose-300 text-sm">MD Dermatology</p>
                  </div>
                </motion.div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-20"
                  style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} />
              </div>

              <div className="p-5 grid grid-cols-3 gap-3">
                {[
                  { value: '10+', label: 'Years Exp.' },
                  { value: '5K+', label: 'Patients' },
                  { value: '4.9★', label: 'Rating' },
                ].map((stat, i) => (
                  <div key={i} className="text-center py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <div className="text-rose-300 font-bold text-lg">{stat.value}</div>
                    <div className="text-white/60 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -right-8 top-8 glass rounded-2xl px-4 py-3 animate-float-delayed"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">Next Available</p>
                  <p className="text-rose-300 text-xs">Today, 3:00 PM</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -left-8 bottom-16 glass rounded-2xl px-4 py-3"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.2)', animationDelay: '2s' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #2e86c1, #1a5276)' }}>
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">FDA Approved</p>
                  <p className="text-blue-300 text-xs">All Procedures</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  )
}
