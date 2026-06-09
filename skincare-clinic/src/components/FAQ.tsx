import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    q: 'Do I need an appointment to visit SkinCare Clinic?',
    a: 'Yes, we recommend booking an appointment to ensure you receive dedicated time with Dr. Vaishali Gaikwad. You can book online through our website, call us, or message us on WhatsApp. Walk-ins are accommodated subject to availability.',
  },
  {
    q: 'Are laser treatments safe?',
    a: 'Absolutely. We use only FDA-approved laser equipment operated by trained professionals under Dr. Gaikwad\'s supervision. All laser treatments are performed after a thorough skin assessment to ensure suitability and safety. Side effects, if any, are typically mild and temporary.',
  },
  {
    q: 'How many sessions are required for visible results?',
    a: 'The number of sessions varies by treatment type and individual skin conditions. Generally: Laser hair removal requires 6–8 sessions, acne scar treatment 3–5 sessions, pigmentation treatment 4–6 sessions, and PRP therapy 4–6 sessions. Dr. Gaikwad will create a personalized plan during your consultation.',
  },
  {
    q: 'Is online consultation available?',
    a: 'Yes! We offer video consultations and chat consultations for patients who cannot visit in person. Online consultations are available Monday to Saturday, 9 AM – 6 PM. You can receive digital prescriptions and treatment plans after your online session.',
  },
  {
    q: 'Do you treat hair loss in both men and women?',
    a: 'Yes, we treat hair loss in all genders. We offer comprehensive hair loss evaluation including scalp analysis, and provide treatments like PRP therapy, mesotherapy, topical treatments, and hair growth protocols customized to your specific type and cause of hair loss.',
  },
  {
    q: 'What treatments are available for acne scars?',
    a: 'We offer multiple evidence-based treatments for acne scars including chemical peels, microneedling, laser resurfacing (fractional CO2), dermal fillers for deep scars, and subcision. Dr. Gaikwad will recommend the most suitable combination based on your scar type and severity.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We request at least 24 hours notice for appointment cancellations or rescheduling. This allows us to offer the slot to other patients. You can cancel or reschedule by calling us or sending a WhatsApp message.',
  },
  {
    q: 'Do you treat skin conditions in children?',
    a: 'Yes, we have a dedicated Pediatric Dermatology service. Dr. Vaishali Gaikwad is experienced in treating skin conditions in children of all ages, including eczema, birthmarks, diaper rash, and other skin disorders in a child-friendly environment.',
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section
      className="section-padding"
      style={{ background: 'linear-gradient(135deg, #fdf6f0 0%, #f8f4f0 100%)' }}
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
          <span className="badge badge-rose mb-4">FAQ</span>
          <h2 className="section-title gradient-text-blue mb-4">
            Frequently Asked Questions
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Find answers to the most common questions about our treatments, procedures, and services.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Icon panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div
              className="rounded-3xl p-8 text-center sticky top-24"
              style={{
                background: 'linear-gradient(135deg, #1a3a5c 0%, #1a5276 100%)',
                boxShadow: '0 20px 60px rgba(26,82,118,0.25)',
              }}
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ background: 'rgba(183,110,121,0.3)' }}>
                <HelpCircle className="w-10 h-10 text-rose-300" />
              </div>
              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Still Have Questions?
              </h3>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                Can't find the answer you're looking for? Our team is happy to help you directly.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+917447665524"
                  className="block w-full py-3 rounded-2xl text-sm font-semibold text-center transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)', color: 'white' }}
                >
                  📞 Call Us Now
                </a>
                <a
                  href="https://wa.me/917447665524"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 rounded-2xl text-sm font-semibold text-center transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: 'white' }}
                >
                  💬 WhatsApp Us
                </a>
                <button
                  onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block w-full py-3 rounded-2xl text-sm font-semibold text-center transition-all hover:opacity-90 border border-white/30 text-white hover:bg-white/10"
                >
                  📅 Book Consultation
                </button>
              </div>
            </div>
          </motion.div>

          {/* FAQ list */}
          <div className="lg:col-span-3 space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07 }}
                className="rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: 'white',
                  border: openIndex === i
                    ? '1px solid rgba(183,110,121,0.3)'
                    : '1px solid rgba(183,110,121,0.1)',
                  boxShadow: openIndex === i
                    ? '0 8px 30px rgba(183,110,121,0.1)'
                    : '0 2px 10px rgba(0,0,0,0.04)',
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                >
                  <span
                    className="font-semibold text-gray-900 text-sm leading-snug"
                    style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.95rem' }}
                  >
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      className="w-5 h-5 transition-colors"
                      style={{ color: openIndex === i ? '#b76e79' : '#9ca3af' }}
                    />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-5 pb-4 pt-0 border-t text-sm text-gray-600 leading-relaxed"
                        style={{ borderColor: 'rgba(183,110,121,0.1)' }}
                      >
                        <div className="pt-3">{faq.a}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
