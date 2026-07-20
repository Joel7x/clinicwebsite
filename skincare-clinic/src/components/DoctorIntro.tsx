import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, GraduationCap, BookOpen, Sparkles } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Advanced Education',
    desc: 'Specialized training in dermatology and cosmetic procedures',
    color: '#b76e79',
  },
  {
    icon: Award,
    title: 'Certified Expert',
    desc: 'Board-certified with multiple professional certifications',
    color: '#1a5276',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    desc: 'Regular updates with latest techniques and technologies',
    color: '#6c3483',
  },
  {
    icon: Sparkles,
    title: 'Patient-Focused',
    desc: 'Dedicated to delivering exceptional results and care',
    color: '#e67e22',
  },
]

export default function DoctorIntro() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fdf6f0 0%, #f8f4f0 100%)' }}
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, #1a5276, transparent)' }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Introduction Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden group">
              {/* Main Intro Image */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative"
                style={{
                  boxShadow: '0 25px 70px rgba(183,110,121,0.25)',
                }}
              >
                <img
                  src="/doctor-intro.png"
                  alt="Dr. Rajesh - Introduction and Credentials"
                  className="w-full h-auto rounded-3xl"
                />
                
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-4 -right-4 glass-card px-6 py-4 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.9))',
                  boxShadow: '0 20px 50px rgba(183,110,121,0.3)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                  >
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold gradient-text">10+ Years</div>
                    <div className="text-xs text-gray-500">Experience</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 w-20 h-20 rounded-2xl opacity-40"
              style={{ background: 'linear-gradient(135deg, #b76e79, #d4a0a7)' }}
            />
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute -bottom-6 -right-12 w-24 h-24 rounded-full opacity-30"
              style={{ background: 'linear-gradient(135deg, #1a5276, #2e86c1)' }}
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pt-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <span className="badge badge-rose mb-4">Professional Profile</span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Expertise You Can{' '}
                <span className="gradient-text">Trust</span>
              </h2>
              
              <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-6">
                Dr. Rajesh brings a wealth of knowledge and experience in dermatology, 
                combining medical expertise with an artistic approach to skincare. His 
                commitment to excellence and patient satisfaction has made him a trusted 
                name in dermatological care.
              </p>

              <div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-rose-100">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-rose-600" />
                  Professional Philosophy
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  "Every patient deserves personalized care that addresses not just the symptoms, 
                  but the root cause. I believe in combining cutting-edge technology with 
                  time-tested dermatological principles to deliver results that enhance both 
                  confidence and quality of life."
                </p>
                <div className="mt-3 pt-3 border-t border-rose-200">
                  <p className="text-rose-600 font-semibold text-sm">— Dr. Rajesh</p>
                </div>
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 sm:mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg"
                  style={{
                    border: `1px solid ${item.color}15`,
                  }}
                  whileHover={{ y: -4 }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                    style={{
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}25`,
                    }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Treatments
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
