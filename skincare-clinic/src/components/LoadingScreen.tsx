import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 40%, #1a5276 100%)' }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 animate-pulse"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-15 animate-pulse"
          style={{ background: 'radial-gradient(circle, #2e86c1, transparent)', animationDelay: '1s' }} />
      </div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        {/* Logo */}
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)', boxShadow: '0 0 40px rgba(183,110,121,0.5)' }}
        >
          <span className="text-white text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>S</span>
        </motion.div>

        <div className="text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white text-3xl font-bold tracking-wide"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            SkinCare Clinic
          </motion.h1>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-rose-300 text-sm tracking-widest uppercase mt-1"
          >
            Dr. Vaishali Gaikwad
          </motion.p>
        </div>

        {/* Loading bar */}
        <motion.div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #b76e79, #d4a0a7)' }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: 1, delay: 0.5 }}
          className="text-white/60 text-sm"
        >
          Loading your experience...
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
