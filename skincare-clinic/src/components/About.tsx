import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Award, Users, Star, CheckCircle2, Stethoscope } from 'lucide-react'
import { useCountUp } from '../hooks/useCountUp'
import AnimatedBackground from './AnimatedBackground'
import EnhancedCard from './EnhancedCard'

const credentials = [
  'MD Dermatology — MUHS',
  'Diploma in Cosmetic Dermatology',
  'Member, IADVL',
  'Certified Laser Specialist',
  'Botox & Fillers Certified',
  'PRP Therapy Specialist',
]

// Animated stat (mod #4)
function AnimatedStat({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const { count, ref } = useCountUp(target, 2000)
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  )
}

const statCards = [
  { icon: Award, target: 10, suffix: '+', label: 'Years of Experience' },
  { icon: Users, target: 5000, suffix: '+', label: 'Patients Treated' },
  { icon: Star, target: 4.9, suffix: '/5', label: 'Patient Rating', isFloat: true },
  { icon: Stethoscope, target: 20, suffix: '+', label: 'Treatments Offered' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-950 relative overflow-hidden" ref={ref}>
      <AnimatedBackground variant="mesh" />
      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="badge badge-rose mb-4">About the Doctor</span>
          <h2 className="section-title gradient-text-blue dark:text-white mb-4">
            Meet Dr. Rajesh
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A leading dermatologist with over a decade of expertise in medical and cosmetic dermatology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Doctor profile card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <EnhancedCard glowColor="#b76e79" intensity="medium" enable3D={true}>
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #fdf6f0 0%, #f8f4f0 100%)',
                  boxShadow: '0 20px 60px rgba(183,110,121,0.12)',
                  border: '1px solid rgba(183,110,121,0.1)',
                }}
              >
              {/* Image area with clip-path reveal */}
              <motion.div
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={inView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
                transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                className="h-80 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #1a5276 50%, #b76e79 100%)' }}
              >
                {/* Actual doctor photo */}
                <img
                  src="/doctor-new.png"
                  alt="Dr. Rajesh"
                  className="w-full h-full object-cover object-center"
                  style={{ filter: 'brightness(0.95)' }}
                />
                {/* Subtle gradient overlay at bottom */}
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(26,58,92,0.5) 0%, transparent 60%)' }} />

                <div className="absolute top-4 right-4 glass rounded-xl px-3 py-1.5">
                  <span className="text-white text-xs font-semibold">⭐ 4.9 Rating</span>
                </div>
                <div className="absolute bottom-4 left-4 glass rounded-xl px-3 py-1.5">
                  <span className="text-white text-xs font-semibold">✓ Verified Doctor</span>
                </div>
              </motion.div>

              <div className="p-6">
                <div className="text-center mb-5">
                  <h3
                    className="text-2xl font-bold text-gray-900 mb-1"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Dr. Rajesh
                  </h3>
                  <p className="text-rose-600 font-semibold">MD Dermatology</p>
                  <p className="text-gray-500 text-sm">Skin & Hair Specialist</p>
                </div>

                {/* Animated stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { target: 10, suffix: '+', lab: 'Years' },
                    { target: 5000, suffix: '+', lab: 'Patients' },
                    { target: 20, suffix: '+', lab: 'Awards' },
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="text-center py-3 rounded-2xl"
                      style={{ background: 'linear-gradient(135deg, rgba(183,110,121,0.08), rgba(183,110,121,0.12))' }}
                    >
                      <div className="text-rose-600 font-bold text-xl">
                        {inView ? <AnimatedStat target={s.target} suffix={s.suffix} /> : `${s.target}${s.suffix}`}
                      </div>
                      <div className="text-gray-500 text-xs">{s.lab}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {credentials.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            </EnhancedCard>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="badge badge-rose mb-4">Expert Care</span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-5 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Trusted Expertise in
              <span className="gradient-text block">Advanced Dermatology</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
              Dr. Rajesh specializes in advanced dermatology, cosmetic procedures, acne management,
              anti-aging treatments, hair restoration, and laser therapies. With over a decade of experience,
              he combines medical excellence with a compassionate approach.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              Her expertise spans across medical and cosmetic dermatology, ensuring each patient receives
              personalized, evidence-based treatment plans using the latest technologies and FDA-approved procedures.
            </p>

            {/* Animated stat cards (mod #4) */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {statCards.map((stat, i) => (
                <EnhancedCard key={i} glowColor="#b76e79" intensity="low" enable3D={true}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="glass-card rounded-2xl p-4 flex items-center gap-3"
                  >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold gradient-text">
                      {inView ? (
                        stat.isFloat
                          ? '4.9/5'
                          : <AnimatedStat target={stat.target} suffix={stat.suffix} />
                      ) : `${stat.target}${stat.suffix}`}
                    </div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                </motion.div>
                </EnhancedCard>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.button
                onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Consultation
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Services
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
