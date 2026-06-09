import { motion } from 'framer-motion'
import { Home, Stethoscope, Calendar, Phone } from 'lucide-react'

const tabs = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: Stethoscope, label: 'Services', id: 'services' },
  { icon: Calendar, label: 'Book', id: 'appointment', highlight: true },
  { icon: Phone, label: 'Contact', id: 'contact' },
]

export default function MobileBottomBar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      style={{
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(183,110,121,0.12)',
        boxShadow: '0 -8px 30px rgba(0,0,0,0.08)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="grid grid-cols-4 px-2 py-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => scrollTo(tab.id)}
            className="flex flex-col items-center gap-0.5 py-1.5 px-2 rounded-xl transition-all active:scale-95"
          >
            {tab.highlight ? (
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center -mt-5 shadow-lg"
                style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)', boxShadow: '0 4px 15px rgba(183,110,121,0.4)' }}
              >
                <tab.icon className="w-5 h-5 text-white" />
              </div>
            ) : (
              <tab.icon className="w-5 h-5 text-gray-500" />
            )}
            <span
              className="text-xs font-medium"
              style={{ color: tab.highlight ? '#b76e79' : '#6b7280', marginTop: tab.highlight ? '2px' : '0' }}
            >
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </motion.nav>
  )
}
