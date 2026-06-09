import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2, Star, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Consultation',
    price: '₹500',
    period: 'per visit',
    desc: 'A thorough skin assessment with Dr. Vaishali Gaikwad and a personalized treatment recommendation.',
    features: [
      'Full skin analysis',
      'Medical history review',
      'Personalized advice',
      'Digital prescription',
      'Follow-up guidance',
    ],
    cta: 'Book Now',
    color: '#1a5276',
    gradient: 'linear-gradient(135deg, #1a5276, #2e86c1)',
    popular: false,
  },
  {
    name: 'Standard Package',
    price: '₹2,999',
    period: 'per month',
    desc: 'A complete skin care program with treatment sessions, follow-ups, and digital support.',
    features: [
      'Everything in Consultation',
      '2 treatment sessions',
      'Monthly follow-up',
      'WhatsApp support',
      'Skincare routine plan',
      'Progress tracking',
    ],
    cta: 'Get Started',
    color: '#b76e79',
    gradient: 'linear-gradient(135deg, #b76e79, #8b4a52)',
    popular: true,
  },
  {
    name: 'Premium Package',
    price: '₹7,999',
    period: 'per month',
    desc: 'Our most comprehensive program — advanced treatments, unlimited support, and priority booking.',
    features: [
      'Everything in Standard',
      '4 premium sessions',
      'Priority appointments',
      'Video consultations',
      'Custom product regimen',
      'Dedicated care coordinator',
      'Emergency contact access',
    ],
    cta: 'Go Premium',
    color: '#6c3483',
    gradient: 'linear-gradient(135deg, #6c3483, #9b59b6)',
    popular: false,
  },
]

export default function PricingSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-padding bg-white dark:bg-gray-950" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge badge-blue mb-4">Pricing & Packages</span>
          <h2 className="section-title gradient-text mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Choose the plan that fits your skin care journey. All packages include a consultation with Dr. Vaishali Gaikwad.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: plan.popular
                  ? plan.gradient
                  : 'white',
                border: plan.popular ? 'none' : '1px solid rgba(183,110,121,0.12)',
                boxShadow: plan.popular
                  ? '0 25px 60px rgba(183,110,121,0.3)'
                  : '0 4px 20px rgba(0,0,0,0.05)',
                transform: plan.popular ? 'scale(1.04)' : 'scale(1)',
              }}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                  <span className="text-white text-xs font-bold">Most Popular</span>
                </div>
              )}

              <div className="p-6">
                {/* Plan icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{
                    background: plan.popular ? 'rgba(255,255,255,0.2)' : `${plan.color}15`,
                  }}
                >
                  <Zap className="w-6 h-6" style={{ color: plan.popular ? 'white' : plan.color }} />
                </div>

                <h3
                  className="text-lg font-bold mb-1"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    color: plan.popular ? 'white' : '#1a1a2e',
                  }}
                >
                  {plan.name}
                </h3>
                <p
                  className="text-sm mb-5 leading-relaxed"
                  style={{ color: plan.popular ? 'rgba(255,255,255,0.75)' : '#6b7280' }}
                >
                  {plan.desc}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className="text-4xl font-bold"
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      color: plan.popular ? 'white' : plan.color,
                    }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-sm ml-1"
                    style={{ color: plan.popular ? 'rgba(255,255,255,0.6)' : '#9ca3af' }}
                  >
                    {plan.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                        style={{ color: plan.popular ? 'rgba(255,255,255,0.9)' : plan.color }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: plan.popular ? 'rgba(255,255,255,0.85)' : '#374151' }}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.button
                  onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-3.5 rounded-2xl font-semibold text-sm transition-all"
                  style={{
                    background: plan.popular
                      ? 'rgba(255,255,255,0.2)'
                      : plan.gradient,
                    color: 'white',
                    border: plan.popular ? '2px solid rgba(255,255,255,0.4)' : 'none',
                  }}
                  whileHover={{ scale: 1.02, opacity: 0.92 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {plan.cta}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-gray-400 text-sm mt-8"
        >
          * Prices are indicative. Final pricing is determined after consultation based on your specific treatment plan.
        </motion.p>
      </div>
    </section>
  )
}
