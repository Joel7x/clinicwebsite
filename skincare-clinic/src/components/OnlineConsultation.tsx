import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Video, MessageCircle, CalendarCheck, FileText, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Video,
    title: 'Video Consultation',
    desc: 'Face-to-face consultation with Dr. Vaishali from the comfort of your home via secure video call.',
    color: '#1a5276',
    gradient: 'linear-gradient(135deg, #1a5276, #2e86c1)',
    badge: 'Most Popular',
    steps: ['Book online', 'Get confirmation', 'Join video call'],
  },
  {
    icon: MessageCircle,
    title: 'Chat Consultation',
    desc: 'Get expert advice through text consultation. Share photos and describe your concerns in detail.',
    color: '#25D366',
    gradient: 'linear-gradient(135deg, #25D366, #128C7E)',
    badge: null,
    steps: ['Send message', 'Share photos', 'Get diagnosis'],
  },
  {
    icon: CalendarCheck,
    title: 'Follow-up Appointments',
    desc: 'Track your treatment progress with scheduled follow-ups and progress monitoring.',
    color: '#b76e79',
    gradient: 'linear-gradient(135deg, #b76e79, #8b4a52)',
    badge: null,
    steps: ['Schedule follow-up', 'Track progress', 'Adjust treatment'],
  },
  {
    icon: FileText,
    title: 'Digital Prescriptions',
    desc: 'Receive instant digital prescriptions and treatment plans directly to your phone or email.',
    color: '#6c3483',
    gradient: 'linear-gradient(135deg, #6c3483, #9b59b6)',
    badge: null,
    steps: ['Consult doctor', 'Get prescription', 'Download/share'],
  },
]

export default function OnlineConsultation() {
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
          <span className="badge badge-blue mb-4">Online Services</span>
          <h2 className="section-title gradient-text-blue dark:text-white mb-4">
            Consult From Anywhere
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Access expert dermatology care from the comfort of your home with our comprehensive
            online consultation platform.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'white',
                border: '1px solid #f0e8e8',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                transition: 'all 0.4s ease',
              }}
              whileHover={{
                y: -8,
                boxShadow: `0 20px 50px ${feat.color}25`,
              }}
            >
              {feat.badge && (
                <div
                  className="absolute top-3 right-3 text-white text-xs font-bold px-2.5 py-1 rounded-full z-10"
                  style={{ background: feat.gradient }}
                >
                  {feat.badge}
                </div>
              )}

              {/* Icon header */}
              <div
                className="h-24 flex items-center justify-center relative overflow-hidden"
                style={{ background: `${feat.color}10` }}
              >
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: feat.gradient }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <feat.icon className="w-7 h-7 text-white" />
                </motion.div>
                {/* BG decoration */}
                <div
                  className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full opacity-20"
                  style={{ background: feat.color }}
                />
              </div>

              <div className="p-5">
                <h3
                  className="text-base font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {feat.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">
                  {feat.desc}
                </p>

                {/* Steps */}
                <div className="space-y-1.5">
                  {feat.steps.map((step, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 font-bold"
                        style={{ background: feat.gradient, fontSize: '9px' }}
                      >
                        {j + 1}
                      </div>
                      <span className="text-xs text-gray-500">{step}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-5 flex items-center gap-1 text-xs font-semibold transition-colors"
                  style={{ color: feat.color }}
                  whileHover={{ x: 3 }}
                >
                  Get Started
                  <ArrowRight className="w-3 h-3" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="rounded-3xl overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, #1a3a5c 0%, #1a5276 50%, #b76e79 100%)',
          }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, white, transparent)' }} />
          </div>
          <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white text-center md:text-left">
              <h3
                className="text-2xl md:text-3xl font-bold mb-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Start Your Online Consultation Today
              </h3>
              <p className="text-white/70">
                Available Monday to Saturday, 9 AM – 6 PM. Evening slots available for video consultations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary whitespace-nowrap"
              >
                <Video className="w-4 h-4" />
                Book Video Call
              </button>
              <a
                href="https://wa.me/917447665524"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
