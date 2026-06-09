import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Smile, Brain, Zap, Shield } from 'lucide-react'

const categories = [
  {
    icon: Smile,
    label: 'Face Treatments',
    gradient: 'linear-gradient(135deg, #b76e79 0%, #8b4a52 100%)',
    shadow: 'rgba(183,110,121,0.35)',
    treatments: [
      { name: 'Acne Treatment', popular: true },
      { name: 'Hydrafacial', popular: false },
      { name: 'Chemical Peel', popular: true },
      { name: 'Anti-Aging', popular: false },
      { name: 'Microneedling', popular: false },
      { name: 'Skin Brightening', popular: true },
    ],
    desc: 'Advanced facial treatments for acne, aging, pigmentation, and overall skin health.',
  },
  {
    icon: Brain,
    label: 'Hair Treatments',
    gradient: 'linear-gradient(135deg, #1a5276 0%, #2e86c1 100%)',
    shadow: 'rgba(26,82,118,0.35)',
    treatments: [
      { name: 'PRP Therapy', popular: true },
      { name: 'Hair Regrowth', popular: false },
      { name: 'Hair Fall Management', popular: true },
      { name: 'Scalp Treatment', popular: false },
      { name: 'Mesotherapy', popular: false },
      { name: 'Hair Analysis', popular: false },
    ],
    desc: 'Comprehensive hair restoration and maintenance treatments for all types of hair loss.',
  },
  {
    icon: Zap,
    label: 'Laser Treatments',
    gradient: 'linear-gradient(135deg, #6c3483 0%, #9b59b6 100%)',
    shadow: 'rgba(108,52,131,0.35)',
    treatments: [
      { name: 'Hair Removal', popular: true },
      { name: 'Pigmentation', popular: true },
      { name: 'Scar Removal', popular: false },
      { name: 'Skin Resurfacing', popular: false },
      { name: 'Tattoo Removal', popular: false },
      { name: 'Vascular Lesions', popular: false },
    ],
    desc: 'State-of-the-art laser procedures for permanent results with minimal downtime.',
  },
  {
    icon: Shield,
    label: 'Medical Dermatology',
    gradient: 'linear-gradient(135deg, #1e8449 0%, #27ae60 100%)',
    shadow: 'rgba(30,132,73,0.35)',
    treatments: [
      { name: 'Psoriasis', popular: false },
      { name: 'Eczema', popular: true },
      { name: 'Allergies', popular: false },
      { name: 'Skin Infections', popular: false },
      { name: 'Vitiligo', popular: false },
      { name: 'Urticaria', popular: false },
    ],
    desc: 'Expert medical management of chronic and acute skin conditions with evidence-based care.',
  },
]

export default function TreatmentCategories() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="treatments"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 50%, #0d1b2a 100%)' }}
      ref={ref}
    >
      {/* BG orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #2e86c1, transparent)' }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge mb-4"
            style={{
              background: 'rgba(183,110,121,0.2)',
              color: '#d4a0a7',
              border: '1px solid rgba(183,110,121,0.3)',
            }}>
            Treatment Categories
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Find Your
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #d4a0a7, #b76e79)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Perfect Treatment
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Browse our comprehensive range of treatments organized by category to find exactly what you need.
          </p>
        </motion.div>

        {/* Category cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.4s ease',
              }}
              whileHover={{
                y: -8,
                boxShadow: `0 20px 50px ${cat.shadow}`,
              }}
            >
              {/* Top gradient bar */}
              <div className="h-1 w-full" style={{ background: cat.gradient }} />

              <div className="p-5">
                {/* Icon */}
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: cat.gradient }}
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <cat.icon className="w-7 h-7 text-white" />
                </motion.div>

                <h3
                  className="text-lg font-bold text-white mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {cat.label}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed mb-4">
                  {cat.desc}
                </p>

                {/* Treatments list */}
                <div className="flex flex-wrap gap-2">
                  {cat.treatments.map((t, j) => (
                    <span
                      key={j}
                      className="text-xs px-2.5 py-1 rounded-full transition-all duration-200"
                      style={{
                        background: t.popular
                          ? 'rgba(183,110,121,0.25)'
                          : 'rgba(255,255,255,0.08)',
                        color: t.popular ? '#d4a0a7' : 'rgba(255,255,255,0.6)',
                        border: t.popular
                          ? '1px solid rgba(183,110,121,0.3)'
                          : '1px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      {t.popular && '★ '}
                      {t.name}
                    </span>
                  ))}
                </div>

                {/* Book button */}
                <motion.button
                  onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-5 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: cat.gradient }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Treatment
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
