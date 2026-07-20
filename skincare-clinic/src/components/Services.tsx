import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  Sparkles, Sun, Smile, Wind, Scissors, Brain,
  Palette, AlertCircle, Fingerprint, Shield, Baby, ChevronRight, Search, X
} from 'lucide-react'
import AnimatedBackground from './AnimatedBackground'
import EnhancedCard from './EnhancedCard'

// Stethoscope inline SVG
function Stethoscope2({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/>
      <circle cx="20" cy="10" r="2"/>
    </svg>
  )
}

const services = [
  { icon: AlertCircle, title: 'Acne & Acne Scar Treatment', category: 'Face', color: '#e74c3c', items: ['Acne management', 'Scar reduction', 'Chemical peels'], desc: 'Comprehensive acne treatment combining medical and cosmetic approaches.' },
  { icon: Sun, title: 'Pigmentation Treatment', category: 'Face', color: '#e67e22', items: ['Melasma', 'Dark spots', 'Uneven skin tone'], desc: 'Advanced pigmentation correction using laser and topical therapies.' },
  { icon: Sparkles, title: 'Skin Brightening', category: 'Face', color: '#f1c40f', items: ['Glow treatments', 'Medical facials', 'Skin rejuvenation'], desc: "Restore your skin's natural glow with our advanced brightening protocols." },
  { icon: Smile, title: 'Anti-Aging Treatments', category: 'Face', color: '#9b59b6', items: ['Botox', 'Fillers', 'Fine line reduction'], desc: 'Turn back the clock with our expert anti-aging treatments.' },
  { icon: Wind, title: 'Laser Treatments', category: 'Laser', color: '#3498db', items: ['Laser hair removal', 'Pigmentation laser', 'Scar reduction laser'], desc: 'FDA-approved laser technologies for precise, effective, and lasting results.' },
  { icon: Brain, title: 'Hair Care & Hair Loss', category: 'Hair', color: '#1abc9c', items: ['Hair fall treatment', 'PRP therapy', 'Hair growth treatments'], desc: 'Comprehensive hair restoration programs to address hair loss.' },
  { icon: Stethoscope2, title: 'Dermatology Consultation', category: 'Medical', color: '#2ecc71', items: ['Skin disorders', 'Allergies', 'Eczema'], desc: 'Expert diagnosis and treatment of medical skin conditions.' },
  { icon: Palette, title: 'Cosmetic Dermatology', category: 'Face', color: '#e91e8c', items: ['Chemical peels', 'Medi-facials', 'Skin polishing'], desc: 'Aesthetic procedures to enhance your natural beauty and confidence.' },
  { icon: Scissors, title: 'Wart & Mole Removal', category: 'Medical', color: '#795548', items: ['Safe removal', 'Minimal scarring', 'Quick recovery'], desc: 'Safe, precise removal of warts, moles, and skin tags.' },
  { icon: Fingerprint, title: 'Nail Disorders', category: 'Medical', color: '#607d8b', items: ['Nail infections', 'Nail health', 'Fungal treatment'], desc: 'Comprehensive nail health care and treatment for all nail disorders.' },
  { icon: Shield, title: 'Skin Infection Treatment', category: 'Medical', color: '#f44336', items: ['Fungal infections', 'Bacterial infections', 'Viral conditions'], desc: 'Expert management of skin infections using evidence-based protocols.' },
  { icon: Baby, title: 'Pediatric Dermatology', category: 'Medical', color: '#ff9800', items: ['Kids skin care', 'Eczema in kids', 'Birthmarks'], desc: "Gentle, specialized dermatology care for children's sensitive skin." },
]

const categories = ['All', 'Face', 'Hair', 'Laser', 'Medical']

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const filtered = services.filter(s => {
    const matchesCategory = activeCategory === 'All' || s.category === activeCategory
    const matchesSearch = searchQuery === '' ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.items.some(item => item.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <section id="services" className="section-padding bg-white dark:bg-gray-950 relative overflow-hidden" ref={ref}>
      <AnimatedBackground variant="dots" />
      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="badge badge-blue mb-4">Our Services</span>
          <h2 className="section-title gradient-text mb-4">
            Comprehensive Skin Care Services
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            From medical dermatology to advanced cosmetic procedures — we offer a complete spectrum of treatments.
          </p>
        </motion.div>

        {/* Filter bar + Search (mods #15, #18) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-8"
        >
          {/* Category filter tabs */}
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="relative px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  background: activeCategory === cat
                    ? 'linear-gradient(135deg, #b76e79, #8b4a52)'
                    : 'rgba(183,110,121,0.08)',
                  color: activeCategory === cat ? 'white' : '#b76e79',
                  border: activeCategory === cat ? 'none' : '1px solid rgba(183,110,121,0.2)',
                  boxShadow: activeCategory === cat ? '0 4px 12px rgba(183,110,121,0.3)' : 'none',
                }}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="ml-1.5 text-xs bg-white/20 px-1.5 py-0.5 rounded-full">
                    {cat === 'All' ? services.length : services.filter(s => s.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search (mod #18) */}
          <div className="relative ml-auto w-full sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search treatments..."
              className="w-full pl-9 pr-8 py-2 rounded-xl border text-sm outline-none transition-all duration-200 bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-gray-200 dark:border-gray-700 focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Services grid with animated layout */}
        <LayoutGroup>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 min-h-[200px]">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? filtered.map((service, i) => (
                <EnhancedCard
                  key={service.title}
                  glowColor={service.color}
                  intensity="medium"
                  enable3D={true}
                >
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onHoverStart={() => setHoveredIndex(i)}
                    onHoverEnd={() => setHoveredIndex(null)}
                    className="group relative rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                      background: hoveredIndex === i ? `linear-gradient(135deg, ${service.color}15, ${service.color}08)` : 'white',
                      border: hoveredIndex === i ? `1px solid ${service.color}30` : '1px solid #f0e8e8',
                      boxShadow: hoveredIndex === i ? `0 25px 50px ${service.color}25` : '0 2px 15px rgba(0,0,0,0.04)',
                      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                  <div className="p-5">
                    {/* Category badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: `${service.color}12`, color: service.color }}
                      >
                        {service.category}
                      </span>
                    </div>

                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${service.color}15`, border: `1px solid ${service.color}25` }}
                    >
                      <service.icon className="w-6 h-6" style={{ color: service.color }} />
                    </div>

                    <h3
                      className="font-bold text-gray-900 dark:text-white mb-2 leading-tight"
                      style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.95rem' }}
                    >
                      {service.title}
                    </h3>

                    <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-3">
                      {service.desc}
                    </p>

                    <div className="space-y-1">
                      {service.items.map((item, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.color }} />
                          <span className="text-xs text-gray-500 dark:text-gray-400">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div
                      className="mt-4 flex items-center gap-1 text-xs font-semibold"
                      style={{ color: service.color }}
                    >
                      Learn More
                      <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, ${service.color}, transparent)`, opacity: hoveredIndex === i ? 1 : 0 }}
                  />

                  {/* Shimmer effect on hover */}
                  {hoveredIndex === i && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ x: '-100%' }}
                      animate={{ x: '200%' }}
                      transition={{ duration: 1.5, ease: 'easeInOut' }}
                      style={{
                        background: `linear-gradient(90deg, transparent, ${service.color}20, transparent)`,
                      }}
                    />
                  )}
                </motion.div>
                </EnhancedCard>
              )) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center py-16 text-gray-400"
                >
                  <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No treatments found for "<strong>{searchQuery}</strong>"</p>
                  <button onClick={() => { setSearchQuery(''); setActiveCategory('All') }} className="mt-3 text-rose-500 text-sm hover:underline">
                    Clear filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 mb-4">Don't see what you're looking for?</p>
          <button
            onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Book a Consultation
          </button>
        </motion.div>
      </div>
    </section>
  )
}
