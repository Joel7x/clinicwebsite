import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Sofa, Zap, Shield, FileDigit, Lock, Calendar, HeartPulse
} from 'lucide-react'

const facilities = [
  {
    icon: Sofa,
    title: 'Modern Consultation Rooms',
    desc: 'Comfortable, private consultation rooms designed for a calm and reassuring experience.',
    color: '#b76e79',
  },
  {
    icon: Zap,
    title: 'Advanced Laser Machines',
    desc: 'FDA-approved, state-of-the-art laser equipment for precision treatments with optimal results.',
    color: '#1a5276',
  },
  {
    icon: Sofa,
    title: 'Premium Waiting Lounge',
    desc: 'A luxurious, comfortable waiting area designed to put patients at ease from arrival.',
    color: '#6c3483',
  },
  {
    icon: FileDigit,
    title: 'Digital Records',
    desc: 'Paperless, secure digital record management for easy access to your treatment history.',
    color: '#e67e22',
  },
  {
    icon: Shield,
    title: 'Sanitized Environment',
    desc: 'Hospital-grade sterilization and sanitation protocols maintained throughout the clinic.',
    color: '#27ae60',
  },
  {
    icon: Calendar,
    title: 'Online Booking',
    desc: '24/7 online appointment scheduling for your convenience. Book from anywhere, anytime.',
    color: '#3498db',
  },
  {
    icon: Lock,
    title: 'Secure Patient Data',
    desc: 'HIPAA-compliant data security measures ensuring your personal and medical data is protected.',
    color: '#e74c3c',
  },
  {
    icon: HeartPulse,
    title: 'Emergency Support',
    desc: 'Round-the-clock emergency contact support for any post-procedure concerns.',
    color: '#b76e79',
  },
]

export default function ClinicFacilities() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="section-padding bg-white dark:bg-gray-950"
      ref={ref}
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge badge-rose mb-4">Our Facilities</span>
          <h2 className="section-title gradient-text mb-4">
            A Premium Clinic Experience
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Every aspect of SkinCare Clinic is designed to provide you with a world-class,
            comfortable, and effective healthcare experience.
          </p>
        </motion.div>

        {/* Facilities grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group relative p-6 rounded-2xl overflow-hidden cursor-default transition-all duration-400"
              style={{
                background: `linear-gradient(135deg, ${facility.color}06, ${facility.color}03)`,
                border: `1px solid ${facility.color}20`,
                transition: 'all 0.3s ease',
              }}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 40px ${facility.color}20`,
              }}
            >
              {/* Decorative circle */}
              <div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10 transition-all duration-300 group-hover:opacity-20 group-hover:scale-150"
                style={{ background: facility.color }}
              />

              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 relative z-10"
                style={{
                  background: `${facility.color}15`,
                  border: `1px solid ${facility.color}25`,
                }}
                whileHover={{ rotate: 5, scale: 1.05 }}
              >
                <facility.icon
                  className="w-7 h-7"
                  style={{ color: facility.color }}
                />
              </motion.div>

              <h3
                className="text-sm font-bold text-gray-900 dark:text-white mb-2 relative z-10"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.95rem' }}
              >
                {facility.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed relative z-10">
                {facility.desc}
              </p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${facility.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-14 rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #fdf6f0 0%, #ede8e2 100%)',
            border: '1px solid rgba(183,110,121,0.1)',
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-rose-100">
            {[
              { value: '10+', label: 'Years of Excellence' },
              { value: '5,000+', label: 'Happy Patients' },
              { value: '20+', label: 'Treatment Types' },
              { value: '4.9★', label: 'Google Rating' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="p-6 text-center"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div
                  className="text-3xl md:text-4xl font-bold mb-1"
                  style={{
                    background: 'linear-gradient(135deg, #b76e79, #8b4a52)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
