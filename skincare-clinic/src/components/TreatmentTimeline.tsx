import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, ClipboardList, Stethoscope, Sparkles, HeartHandshake } from 'lucide-react'

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Initial Consultation',
    desc: 'A thorough skin assessment where Dr. Vaishali listens to your concerns and reviews your medical history.',
    color: '#b76e79',
    duration: '30–45 min',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Skin Diagnosis',
    desc: 'Advanced skin analysis using dermoscopy and diagnostic tools to identify the root cause of your concern.',
    color: '#1a5276',
    duration: '15 min',
  },
  {
    icon: Stethoscope,
    step: '03',
    title: 'Personalized Treatment Plan',
    desc: 'A custom protocol is designed specifically for your skin type, lifestyle, and treatment goals.',
    color: '#6c3483',
    duration: '10 min',
  },
  {
    icon: Sparkles,
    step: '04',
    title: 'Treatment Procedure',
    desc: 'Comfortable, professional treatment in our sterile, state-of-the-art clinic environment.',
    color: '#1abc9c',
    duration: 'Varies',
  },
  {
    icon: HeartHandshake,
    step: '05',
    title: 'Follow-up & Results',
    desc: 'Scheduled follow-up appointments to track progress, adjust the plan, and ensure lasting results.',
    color: '#e67e22',
    duration: 'Ongoing',
  },
]

export default function TreatmentTimeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 100%)' }}
      ref={ref}
    >
      {/* BG orbs */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge mb-4" style={{ background: 'rgba(183,110,121,0.2)', color: '#d4a0a7', border: '1px solid rgba(183,110,121,0.3)' }}>
            Your Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            How It Works
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            From your first visit to glowing results — here's what to expect at SkinCare Clinic.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 hidden md:block"
            style={{ background: 'linear-gradient(180deg, #b76e79, #1a5276, #6c3483, #1abc9c, #e67e22)' }} />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="md:pl-20 relative"
              >
                {/* Step dot */}
                <div
                  className="absolute left-5 top-5 w-6 h-6 rounded-full border-2 border-gray-900 hidden md:flex items-center justify-center z-10"
                  style={{ background: step.color }}
                />

                <div
                  className="rounded-2xl p-5 flex items-start gap-4 group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${step.color}20`,
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ background: `${step.color}20` }}
                  >
                    <step.icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: step.color }}
                      >
                        Step {step.step}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: `${step.color}15`, color: step.color }}
                      >
                        {step.duration}
                      </span>
                    </div>
                    <h3
                      className="text-base font-bold text-white mb-1"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Start Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  )
}
