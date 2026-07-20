import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Zap } from 'lucide-react'
import FloatingParticles from './FloatingParticles'
import EnhancedCard from './EnhancedCard'

// All images downloaded locally to /public/treatments/
const gallery = [
  {
    category: 'Acne Treatment',
    sessions: '3 Sessions',
    improvement: '90%',
    beforeImg: '/treatments/acne-before.jpg',
    afterImg:  '/treatments/acne-after.jpg',
  },
  {
    category: 'Pigmentation Correction',
    sessions: '5 Sessions',
    improvement: '85%',
    beforeImg: '/treatments/pigmentation-before.jpg',
    afterImg:  '/treatments/pigmentation-after.jpg',
  },
  {
    category: 'Hair Restoration',
    sessions: 'PRP × 6',
    improvement: '80%',
    beforeImg: '/treatments/hair-before.jpg',
    afterImg:  '/treatments/hair-after.jpg',
  },
  {
    category: 'Laser Treatment',
    sessions: '4 Sessions',
    improvement: '95%',
    beforeImg: '/treatments/laser-before.jpg',
    afterImg:  '/treatments/laser-after.jpg',
  },
  {
    category: 'Anti-Aging',
    sessions: 'Botox + Fillers',
    improvement: '88%',
    beforeImg: '/treatments/antiaging-before.jpg',
    afterImg:  '/treatments/antiaging-after.jpg',
  },
  {
    category: 'Skin Brightening',
    sessions: '4 Facials',
    improvement: '75%',
    beforeImg: '/treatments/brightening-before.jpg',
    afterImg:  '/treatments/brightening-after.jpg',
  },
]

export default function BeforeAfter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      id="gallery"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fdf6f0 0%, #f8f4f0 100%)' }}
      ref={ref}
    >
      <FloatingParticles count={15} size="small" speed="slow" colors={['#b76e79', '#d4a0a7']} />
      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge badge-rose mb-4">Results Gallery</span>
          <h2 className="section-title gradient-text mb-4">
            Real Results, Real Confidence
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            See the transformational results our patients have achieved with our advanced treatments.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {gallery.map((item, i) => (
            <EnhancedCard
              key={i}
              glowColor="#b76e79"
              intensity="low"
              enable3D={true}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                onHoverStart={() => setHoveredIndex(i)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer"
                style={{
                  boxShadow: hoveredIndex === i ? '0 25px 60px rgba(183,110,121,0.25)' : '0 4px 20px rgba(183,110,121,0.1)',
                  border: '1px solid rgba(183,110,121,0.1)',
                  background: 'white',
                  transition: 'all 0.4s ease',
                }}
              >
              {/* Before/After images */}
              <div className={`flex ${i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-48' : 'h-56'}`}>
                {/* Before */}
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={item.beforeImg}
                    alt={`${item.category} before`}
                    className="w-full h-full object-cover object-center"
                    style={{ filter: 'saturate(0.7) brightness(0.88)' }}
                  />
                  <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm font-semibold">
                    Before
                  </div>
                </div>

                {/* Divider */}
                <div className="w-0.5 bg-white/70 z-10 relative flex items-center justify-center flex-shrink-0">
                  <motion.div
                    className="absolute w-6 h-6 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center shadow-lg z-20"
                    animate={hoveredIndex === i ? { scale: [1, 1.2, 1], rotate: 360 } : { scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Zap className="w-3 h-3 text-white" fill="white" />
                  </motion.div>
                </div>

                {/* After */}
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={item.afterImg}
                    alt={`${item.category} after`}
                    className="w-full h-full object-cover object-center"
                    style={{ filter: 'saturate(1.1) brightness(1.05)' }}
                  />
                  <div className="absolute top-2 right-2 bg-rose-500/90 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm font-semibold">
                    After
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-gray-900 text-sm"
                    style={{ fontFamily: 'Playfair Display, serif' }}>
                    {item.category}
                  </h4>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, rgba(183,110,121,0.1), rgba(183,110,121,0.15))',
                      color: '#b76e79',
                    }}
                  >
                    +{item.improvement}
                  </span>
                </div>
                <p className="text-gray-400 text-xs">{item.sessions}</p>

                {/* Progress bar */}
                <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: item.improvement } : { width: 0 }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #b76e79, #d4a0a7)' }}
                  />
                </div>
              </div>
              </motion.div>
            </EnhancedCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <p className="text-gray-400 text-sm mb-4">
            * Individual results may vary. All photos are from actual patients with consent.
          </p>
          <button
            onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Start Your Transformation
          </button>
        </motion.div>
      </div>
    </section>
  )
}
