import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles } from 'lucide-react'

interface Props {
  visible: boolean
  onClose: () => void
}

export default function AnnouncementBanner({ visible, onClose }: Props) {

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-3 px-4 py-2.5 text-white text-sm font-medium"
          style={{ background: 'linear-gradient(90deg, #8b4a52, #b76e79, #d4a0a7, #b76e79, #8b4a52)', backgroundSize: '200% 100%', animation: 'gradient-shift 4s linear infinite' }}
        >
          <Sparkles className="w-4 h-4 text-yellow-200 flex-shrink-0" />
          <span className="text-center">
            🎉 <strong>Limited Offer:</strong> Free skin consultation this week —{' '}
            <button
              onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
              className="underline underline-offset-2 hover:text-yellow-200 transition-colors font-semibold"
            >
              Book Now →
            </button>
          </span>
          <button
            onClick={onClose}
            className="absolute right-4 p-1 rounded-full hover:bg-white/20 transition-colors"
            aria-label="Dismiss announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
