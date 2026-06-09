import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Stethoscope, ClipboardList, Cpu, Zap,
  ShieldCheck, Heart, Video, FileText
} from 'lucide-react'

const features = [
  {
    icon: Stethoscope,
    title: 'Experienced Dermatologist',
    desc: 'Over 10 years of specialized dermatology practice with thousands of successful treatments.',
    color: '#b76e79',
    bg: 'linear-gradient(135deg, rgba(183,110,121,0.1), rgba(183,110,121,0.05))',
  },
  {
    icon: ClipboardList,
    title: 'Personalized Treatment Plans',
    desc: 'Customized protocols tailored to your specific skin type, concerns, and lifestyle.',
    color: '#1a5276',
    bg: 'linear-gradient(135deg, rgba(26,82,118,0.1), rgba(26,82,118,0.05))',
  },
  {
    icon: Cpu,
    title: 'Modern Equipment',
    desc: 'State-of-the-art dermatology equipment and the latest diagnostic technology.',
    color: '#b76e79',
    bg: 'linear-gradient(135deg, rgba(183,110,121,0.1), rgba(183,110,121,0.05))',
  },
  {
    icon: Zap,
    title: 'Advanced Laser Technology',
    desc: 'FDA-approved laser systems for hair removal, pigmentation, and scar treatments.',
    color: '#1a5276',
    bg: 'linear-gradient(135deg, rgba(26,82,118,0.1), rgba(26,82,118,0.05))',
  },
  {
    icon: ShieldCheck,
    title: 'Sterile Environment',
    desc: 'Hospital-grade sterilization protocols ensuring maximum safety for every procedure.',
    color: '#b76e79',
    bg: 'linear-gradient(135deg, rgba(183,110,121,0.1), rgba(183,110,121,0.05))',
  },
  {
    icon: Heart,
    title: 'Patient-Centric Care',
    desc: 'Your comfort and satisfaction are our priority. We listen before we treat.',
    color: '#1a5276',
    bg: 'linear-gradient(135deg, rgba(26,82,118,0.1), rgba(26,82,118,0.05))',
  },
  {
    icon: Video,
    title: 'Online Consultation',
    desc: 'Convenient video consultations from the comfort of your home.',
    color: '#b76e79',
    bg: 'linear-gradient(135deg, rgba(183,110,121,0.1), rgba(183,110,121,0.05))',
  },
  {
    icon: FileText,
    title: 'Digital Prescriptions',
    desc: 'Instant digital prescriptions and treatment records accessible anytime.',
    color: '#1a5276',
    bg: 'linear-gradient(135deg, rgba(26,82,118,0.1), rgba(26,82,118,0.05))',
  },
]

export default function WhyChooseUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fdf6f0 0%, #f8f4f0 50%, #ede8e2 100%)' }}
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(183,110,121,0.15), transparent)' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(26,82,118,0.15), transparent)' }} />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge badge-rose mb-4">Why Choose Us</span>
          <h2 className="section-title gradient-text-blue mb-4">
            The SkinCare Difference
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            We combine medical excellence with a luxurious patient experience to deliver results you can see and feel.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass-card rounded-2xl p-6 card-hover group"
            >
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300"
                style={{ background: feat.bg, border: `1px solid ${feat.color}25` }}
              >
                <feat.icon
                  className="w-7 h-7 transition-transform group-hover:scale-110"
                  style={{ color: feat.color }}
                />
              </motion.div>

              <h3
                className="text-base font-bold text-gray-900 mb-2 group-hover:text-rose-700 transition-colors"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {feat.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feat.desc}
              </p>

              {/* Bottom accent */}
              <div
                className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: `linear-gradient(90deg, ${feat.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
