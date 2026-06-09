import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'

const posts = [
  {
    title: '5 Signs Your Acne Needs Medical Treatment',
    excerpt: 'Over-the-counter products not working? Here are the clear signals that it\'s time to see a dermatologist for your acne.',
    category: 'Acne',
    date: 'May 20, 2024',
    readTime: '4 min read',
    color: '#e74c3c',
    gradient: 'linear-gradient(135deg, #e74c3c22, #e74c3c08)',
  },
  {
    title: 'PRP Therapy for Hair Loss: What to Expect',
    excerpt: 'A complete guide to Platelet-Rich Plasma therapy — the science behind it, the procedure, recovery, and realistic results.',
    category: 'Hair Care',
    date: 'May 10, 2024',
    readTime: '6 min read',
    color: '#1abc9c',
    gradient: 'linear-gradient(135deg, #1abc9c22, #1abc9c08)',
  },
  {
    title: 'Laser Hair Removal vs Waxing: The Truth',
    excerpt: 'We break down the cost, pain, effectiveness, and longevity of both methods so you can make an informed decision.',
    category: 'Laser',
    date: 'Apr 28, 2024',
    readTime: '5 min read',
    color: '#3498db',
    gradient: 'linear-gradient(135deg, #3498db22, #3498db08)',
  },
  {
    title: 'How to Build the Perfect Skincare Routine',
    excerpt: 'From cleanser to SPF — Dr. Vaishali\'s expert guide to building a dermatologist-approved daily skincare routine.',
    category: 'Skin Care',
    date: 'Apr 15, 2024',
    readTime: '7 min read',
    color: '#b76e79',
    gradient: 'linear-gradient(135deg, #b76e7922, #b76e7908)',
  },
]

export default function BlogSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="section-padding"
      style={{ background: 'linear-gradient(135deg, #fdf6f0 0%, #f8f4f0 100%)' }}
      ref={ref}
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="badge badge-rose mb-4">Skin Tips & Insights</span>
            <h2 className="section-title gradient-text-blue">
              Expert Advice From Dr. Gaikwad
            </h2>
          </div>
          <button
            className="btn-outline whitespace-nowrap self-start md:self-auto"
            style={{ fontSize: '14px', padding: '10px 24px' }}
          >
            View All Articles
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden cursor-pointer bg-white transition-all duration-400"
              style={{
                border: '1px solid rgba(183,110,121,0.1)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.04)',
              }}
              whileHover={{ y: -6, boxShadow: `0 20px 40px ${post.color}20` }}
            >
              {/* Thumbnail */}
              <div
                className="h-40 relative overflow-hidden flex items-center justify-center"
                style={{ background: post.gradient }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: `${post.color}20`, border: `1px solid ${post.color}30` }}
                >
                  <Tag className="w-8 h-8" style={{ color: post.color }} />
                </div>
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-xs font-semibold"
                  style={{ background: post.color }}
                >
                  {post.category}
                </div>
              </div>

              <div className="p-4">
                <h3
                  className="font-bold text-gray-900 text-sm mb-2 leading-snug group-hover:text-rose-600 transition-colors line-clamp-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {post.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    style={{ color: post.color }}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
