import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Shield, Star, Award } from 'lucide-react'

const trustPoints = [
  {
    icon: Heart,
    title: 'Compassionate Care',
    description: 'We listen, understand, and create a comfortable environment for every patient',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'FDA-approved procedures with hospital-grade sterilization standards',
  },
  {
    icon: Star,
    title: 'Proven Results',
    description: '5000+ satisfied patients with visible, lasting improvements',
  },
  {
    icon: Award,
    title: 'Expert Excellence',
    description: '10+ years of specialized dermatology practice and continuous education',
  },
]

export default function TrustAndCare() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="section-padding relative overflow-hidden bg-white dark:bg-gray-950"
      ref={ref}
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/4 -left-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-1/4 -right-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, #1a5276, transparent)' }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden group">
              {/* Main Image */}
              <motion.img
                src="/doctor-with-patient.png"
                alt="Dr. Rajesh providing personalized care"
                className="w-full h-auto rounded-3xl"
                style={{
                  boxShadow: '0 25px 70px rgba(183,110,121,0.2)',
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Overlay gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute top-6 left-6 glass-card px-4 py-2 rounded-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-semibold text-gray-900">Personalized Consultation</span>
                </div>
              </motion.div>

              {/* Bottom badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute bottom-6 right-6 glass-card px-4 py-2 rounded-xl"
              >
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-semibold text-gray-900">4.9/5 Rating</span>
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-8 -left-8 w-24 h-24 rounded-full opacity-20"
              style={{ background: 'linear-gradient(135deg, #b76e79, #d4a0a7)' }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-15"
              style={{ background: 'linear-gradient(135deg, #1a5276, #2e86c1)' }}
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="badge badge-rose mb-4">Patient-Centered Approach</span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Journey to{' '}
              <span className="gradient-text">Healthy, Beautiful Skin</span>
            </h2>
            
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              At SkinCare Clinic, we believe that every patient deserves personalized attention 
              and care. Dr. Rajesh takes the time to understand your concerns, evaluate 
              your skin health, and develop customized treatment plans that deliver real, lasting results.
            </p>

            {/* Trust points grid */}
            <div className="space-y-4 mb-6 sm:mb-8">
              {trustPoints.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                  className="flex items-start gap-4 group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, rgba(183,110,121,0.1), rgba(183,110,121,0.05))',
                      border: '1px solid rgba(183,110,121,0.2)',
                    }}
                  >
                    <point.icon className="w-5 h-5 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      {point.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Your Consultation
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More About Dr. Rajesh
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
