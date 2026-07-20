import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import FloatingParticles from './FloatingParticles'
import EnhancedCard from './EnhancedCard'

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    treatment: 'Acne Treatment',
    review: "Dr. Rajesh is absolutely amazing! I had been struggling with acne for years and after just 3 sessions, my skin transformed completely. He's not just a doctor but a true skin artist. The clinic is spotless and the staff is incredibly welcoming.",
    avatar: 'PS',
    color: '#b76e79',
  },
  {
    name: 'Anita Desai',
    location: 'Pune',
    rating: 5,
    treatment: 'Laser Hair Removal',
    review: "I had laser hair removal done at SkinCare Clinic and the results are outstanding. The technology they use is top-notch and the procedure was comfortable. Dr. Gaikwad explained everything clearly before starting. Highly recommend!",
    avatar: 'AD',
    color: '#1a5276',
  },
  {
    name: 'Rohit Mehta',
    location: 'Nashik',
    rating: 5,
    treatment: 'Hair PRP Therapy',
    review: "I was losing confidence due to hair loss. Dr. Rajesh recommended PRP therapy and after 6 sessions, I can see significant regrowth. The doctor is very professional and knowledgeable. The clinic environment feels premium and trustworthy.",
    avatar: 'RM',
    color: '#6c3483',
  },
  {
    name: 'Sneha Kulkarni',
    location: 'Nagpur',
    rating: 5,
    treatment: 'Pigmentation Treatment',
    review: "I had stubborn melasma for years. Dr. Gaikwad curated a personalized treatment plan and within 2 months I can see a dramatic improvement. The online consultation option is so convenient for follow-ups. 5 stars without hesitation!",
    avatar: 'SK',
    color: '#e67e22',
  },
  {
    name: 'Deepak Patil',
    location: 'Aurangabad',
    rating: 5,
    treatment: 'Anti-Aging Botox',
    review: "I was nervous about Botox but Dr. Rajesh made me feel so comfortable and explained the entire process. The results are natural and beautiful, exactly what I wanted. I look refreshed, not overdone. Will definitely return!",
    avatar: 'DP',
    color: '#1abc9c',
  },
  {
    name: 'Kavita Joshi',
    location: 'Kolhapur',
    rating: 5,
    treatment: 'Eczema Treatment',
    review: "My son has been suffering from eczema since childhood. After consulting Dr. Gaikwad, we finally have a proper treatment plan that works. She is very patient with kids and explains things in a way parents can understand.",
    avatar: 'KJ',
    color: '#27ae60',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const goNext = () => {
    setDirection(1)
    setCurrent(c => (c + 1) % testimonials.length)
  }

  const goPrev = () => {
    setDirection(-1)
    setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(goNext, 5000)
    return () => clearInterval(interval)
  }, [])

  const visible = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ]

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 50%, #0d1b2a 100%)' }}
      ref={ref}
    >
      {/* BG with animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 animate-blob"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} 
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 animate-blob"
          style={{ background: 'radial-gradient(circle, #2e86c1, transparent)', animationDelay: '3s' }} 
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-5 animate-blob"
          style={{ 
            background: 'radial-gradient(circle, #d4a0a7, transparent)',
            animationDelay: '5s',
            transform: 'translate(-50%, -50%)',
          }} 
        />
      </div>
      <FloatingParticles count={20} size="small" speed="slow" colors={['#b76e79', '#2e86c1', '#d4a0a7']} />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge mb-4"
            style={{
              background: 'rgba(183,110,121,0.2)',
              color: '#d4a0a7',
              border: '1px solid rgba(183,110,121,0.3)',
            }}>
            Patient Stories
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-white font-bold text-lg">4.9</span>
            <span className="text-white/50">· 500+ Reviews on Google</span>
          </div>
        </motion.div>

        {/* Desktop: 3 cards, Mobile: 1 card */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">
          {visible.map((testimonial, i) => (
            <EnhancedCard
              key={current + i}
              glowColor={testimonial.color}
              intensity={i === 1 ? 'high' : 'low'}
              enable3D={true}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-2xl p-6 ${i === 1 ? 'scale-105 z-10' : 'scale-100 opacity-90'}`}
                style={{
                  background: i === 1 
                    ? 'rgba(255,255,255,0.08)' 
                    : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${i === 1 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.1)'}`,
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                }}
              >
              <Quote
                className="w-8 h-8 mb-4 opacity-40"
                style={{ color: testimonial.color }}
              />

              <p className="text-white/75 text-sm leading-relaxed mb-5 line-clamp-4">
                "{testimonial.review}"
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: `${testimonial.color}60` }}
                  >
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-white/40 text-xs">{testimonial.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StarRating rating={testimonial.rating} />
                  <p
                    className="text-xs mt-1 font-medium"
                    style={{ color: testimonial.color }}
                  >
                    {testimonial.treatment}
                  </p>
                </div>
              </div>
            </motion.div>
            </EnhancedCard>
          ))}
        </div>

        {/* Mobile: single card */}
        <div className="lg:hidden mb-8 px-4 sm:px-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 50 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl p-4 sm:p-6"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <Quote className="w-8 h-8 mb-4 text-rose-400 opacity-60" />
              <p className="text-white/75 text-sm leading-relaxed mb-5">
                "{testimonials[current].review}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: `${testimonials[current].color}60` }}
                  >
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonials[current].name}</p>
                    <p className="text-white/40 text-xs">{testimonials[current].location}</p>
                  </div>
                </div>
                <StarRating rating={testimonials[current].rating} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={goPrev}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '24px' : '8px',
                  background: i === current
                    ? 'linear-gradient(90deg, #b76e79, #d4a0a7)'
                    : 'rgba(255,255,255,0.3)',
                }}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
