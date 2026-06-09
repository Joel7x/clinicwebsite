import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, CheckCircle2, X, Trash2, Sparkles, MessageSquare } from 'lucide-react'
import { useAdmin } from '../useAdminStore'
import type { Review } from '../types'

const STATUS_STYLE: Record<Review['status'], { bg: string; color: string; label: string }> = {
  pending:  { bg: '#fef3c7', color: '#92400e', label: 'Pending' },
  approved: { bg: '#dcfce7', color: '#166534', label: 'Approved' },
  rejected: { bg: '#fee2e2', color: '#991b1b', label: 'Rejected' },
  featured: { bg: 'linear-gradient(135deg, rgba(183,110,121,0.15), rgba(212,160,167,0.1))', color: '#8b4a52', label: '⭐ Featured' },
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="w-3.5 h-3.5" fill={i < rating ? '#f59e0b' : 'none'} stroke={i < rating ? '#f59e0b' : '#d1d5db'} />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  const { reviews, updateReview, deleteReview } = useAdmin()
  const [filter, setFilter] = useState<Review['status'] | 'all'>('all')

  const filtered = filter === 'all' ? reviews : reviews.filter(r => r.status === filter)

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '0'

  const countByRating = [5,4,3,2,1].map(n => ({
    rating: n,
    count: reviews.filter(r => r.rating === n).length,
    pct: reviews.length ? Math.round((reviews.filter(r => r.rating === n).length / reviews.length) * 100) : 0,
  }))

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Reviews & Testimonials</h2>
        <p className="text-xs text-gray-400">{reviews.length} total reviews</p>
      </div>

      {/* Rating summary */}
      <div className="grid sm:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5 flex items-center gap-6"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <div className="text-center flex-shrink-0">
            <p className="text-5xl font-black text-gray-900 dark:text-white">{avgRating}</p>
            <StarRow rating={Math.round(parseFloat(avgRating))} />
            <p className="text-xs text-gray-400 mt-1">{reviews.length} reviews</p>
          </div>
          <div className="flex-1 space-y-1.5">
            {countByRating.map(row => (
              <div key={row.rating} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-4">{row.rating}</span>
                <Star className="w-3 h-3 text-yellow-400 flex-shrink-0" fill="#f59e0b" />
                <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${row.pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-yellow-400"
                  />
                </div>
                <span className="text-xs text-gray-400 w-6 text-right">{row.count}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">By Status</p>
          <div className="grid grid-cols-2 gap-3">
            {(['pending','approved','featured','rejected'] as Review['status'][]).map(s => {
              const cnt = reviews.filter(r => r.status === s).length
              const style = STATUS_STYLE[s]
              return (
                <div key={s} className="rounded-xl p-3" style={{ background: typeof style.bg === 'string' && style.bg.includes('gradient') ? style.bg : `${style.color}10` }}>
                  <p className="text-2xl font-black" style={{ color: style.color }}>{cnt}</p>
                  <p className="text-xs font-semibold" style={{ color: style.color }}>{style.label}</p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2">
        {(['all','pending','approved','featured','rejected'] as const).map(s => (
          <button key={s}
            onClick={() => setFilter(s)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
            style={filter === s
              ? s === 'all' ? { background: '#374151', color: 'white' } : { background: STATUS_STYLE[s].bg, color: STATUS_STYLE[s].color }
              : { background: '#f9fafb', color: '#6b7280', border: '1px solid #e5e7eb' }
            }>
            {s === 'all' ? 'All' : STATUS_STYLE[s].label}
          </button>
        ))}
      </div>

      {/* Reviews list */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {filtered.map((review, i) => {
            const s = STATUS_STYLE[review.status]
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl bg-white dark:bg-gray-900 p-4 hover:shadow-md transition-all"
                style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{review.patientName}</p>
                    <StarRow rating={review.rating} />
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-lg"
                    style={{ background: typeof s.bg === 'string' && s.bg.includes('gradient') ? 'rgba(183,110,121,0.12)' : s.bg, color: s.color }}>
                    {s.label}
                  </span>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3 line-clamp-3">
                  "{review.message}"
                </p>

                {review.treatment && (
                  <p className="text-xs text-gray-400 mb-3">
                    <span className="font-semibold">Treatment:</span> {review.treatment}
                  </p>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800">
                  <span className="text-xs text-gray-400">{review.date}</span>
                  <div className="flex items-center gap-1">
                    {review.status !== 'approved' && review.status !== 'featured' && (
                      <button onClick={() => updateReview(review.id, { status: 'approved' })}
                        className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-500 transition-all" title="Approve">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {review.status !== 'featured' && (
                      <button onClick={() => updateReview(review.id, { status: 'featured' })}
                        className="p-1.5 rounded-lg hover:bg-yellow-50 text-gray-400 hover:text-yellow-500 transition-all" title="Feature">
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {review.status !== 'rejected' && (
                      <button onClick={() => updateReview(review.id, { status: 'rejected' })}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all" title="Reject">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button onClick={() => deleteReview(review.id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all" title="Delete">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 text-sm">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-30" />
            No reviews in this category
          </div>
        )}
      </div>
    </div>
  )
}
