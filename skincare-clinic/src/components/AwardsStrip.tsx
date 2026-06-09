import { motion } from 'framer-motion'
import { useRef } from 'react'

const associations = [
  { name: 'IADVL', full: 'Indian Assoc. of Dermatologists', emoji: '🏥' },
  { name: 'ISDS', full: 'Indian Society of Dermatology', emoji: '⚕️' },
  { name: 'MUHS', full: 'Maharashtra University of Health Sciences', emoji: '🎓' },
  { name: 'FDA Approved', full: 'All Procedures FDA Certified', emoji: '✅' },
  { name: 'ISO Certified', full: 'ISO 9001:2015 Quality', emoji: '🏆' },
  { name: 'Google 4.9★', full: '500+ Patient Reviews', emoji: '⭐' },
  { name: 'IADVL', full: 'Indian Assoc. of Dermatologists', emoji: '🏥' },
  { name: 'ISDS', full: 'Indian Society of Dermatology', emoji: '⚕️' },
  { name: 'MUHS', full: 'Maharashtra University of Health Sciences', emoji: '🎓' },
  { name: 'FDA Approved', full: 'All Procedures FDA Certified', emoji: '✅' },
  { name: 'ISO Certified', full: 'ISO 9001:2015 Quality', emoji: '🏆' },
  { name: 'Google 4.9★', full: '500+ Patient Reviews', emoji: '⭐' },
]

export default function AwardsStrip() {
  const trackRef = useRef<HTMLDivElement>(null)

  return (
    <section
      className="py-10 overflow-hidden relative"
      style={{ background: 'linear-gradient(135deg, #fdf6f0, #f8f4f0)' }}
    >
      <div className="container-custom mb-6">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest">
          Certified & Recognized By
        </p>
      </div>

      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #fdf6f0, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #fdf6f0, transparent)' }} />

      {/* Scrolling track */}
      <div className="flex overflow-hidden">
        <motion.div
          ref={trackRef}
          className="flex gap-4 items-center"
          animate={{ x: [0, -50 * associations.length / 2] }}
          transition={{
            duration: 25,
            ease: 'linear',
            repeat: Infinity,
          }}
          style={{ width: 'max-content' }}
        >
          {associations.map((a, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white flex-shrink-0"
              style={{
                border: '1px solid rgba(183,110,121,0.12)',
                boxShadow: '0 2px 10px rgba(183,110,121,0.06)',
                minWidth: '180px',
              }}
            >
              <span className="text-2xl">{a.emoji}</span>
              <div>
                <p className="font-bold text-gray-800 text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {a.name}
                </p>
                <p className="text-gray-400 text-xs leading-tight">{a.full}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
