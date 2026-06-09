import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, X, ShieldCheck } from 'lucide-react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookie-consent')
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 3000)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-20 lg:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-[9997]"
        >
          <div
            className="rounded-2xl p-5 shadow-2xl"
            style={{
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(183,110,121,0.15)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
            }}
          >
            <button
              onClick={decline}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
              >
                <Cookie className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4
                  className="font-bold text-gray-900 text-sm"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  We value your privacy
                </h4>
                <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">
                  We use cookies to enhance your browsing experience and analyze our traffic.
                  Your data is handled per India's DPDP Act guidelines.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
              <ShieldCheck className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
              No personal data is sold to third parties.
            </div>

            <div className="flex gap-2">
              <button
                onClick={accept}
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
              >
                Accept All
              </button>
              <button
                onClick={decline}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all border text-gray-600 hover:bg-gray-50"
                style={{ borderColor: '#e5e7eb' }}
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
