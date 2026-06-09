import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Phone, Calendar } from 'lucide-react'

// WhatsApp SVG since it's not in this lucide-react version
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

const quickMessages = [
  { text: 'Book an appointment', msg: 'Hello! I would like to book an appointment at SkinCare Clinic.' },
  { text: 'Ask about treatments', msg: 'Hi! I have a question about your skin treatments.' },
  { text: 'Get a consultation', msg: 'Hello! I am interested in an online consultation with Dr. Vaishali Gaikwad.' },
]

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false)

  const sendMessage = (msg: string) => {
    window.open(`https://wa.me/917447665524?text=${encodeURIComponent(msg)}`, '_blank')
    setOpen(false)
  }

  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.25 }}
            className="w-72 rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'white',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3 flex items-center gap-3"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/40 flex-shrink-0">
                <img
                  src="/Doc Image.jpg"
                  alt="Dr. Vaishali Gaikwad"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-white font-bold text-sm">SkinCare Clinic</p>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-300 inline-block" />
                  Typically replies within 1 hour
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-auto text-white/80 hover:text-white"
                aria-label="Close WhatsApp chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat bubble */}
            <div className="p-4" style={{ background: '#ECE5DD' }}>
              <div className="bg-white rounded-xl rounded-tl-none px-3 py-2.5 text-sm text-gray-700 shadow-sm max-w-[85%]">
                <p className="font-semibold text-green-700 text-xs mb-1">Dr. Vaishali Gaikwad</p>
                Hello! 👋 How can we help you today? Choose an option below or type your message.
                <p className="text-gray-400 text-xs mt-1 text-right">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            {/* Quick messages */}
            <div className="p-3 space-y-2 border-t border-gray-100">
              {quickMessages.map((qm, i) => (
                <motion.button
                  key={i}
                  onClick={() => sendMessage(qm.msg)}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all hover:text-white"
                  style={{ background: 'rgba(37,211,102,0.1)', color: '#128C7E', border: '1px solid rgba(37,211,102,0.2)' }}
                  whileHover={{ scale: 1.01, background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="flex items-center gap-2">
                    <Send className="w-3 h-3 flex-shrink-0" />
                    {qm.text}
                  </span>
                </motion.button>
              ))}

              <div className="grid grid-cols-2 gap-2 mt-1">
                <a
                  href="tel:+917447665524"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                >
                  <Phone className="w-3 h-3" /> Call Now
                </a>
                <button
                  onClick={() => {
                    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })
                    setOpen(false)
                  }}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #1a5276, #2e86c1)' }}
                >
                  <Calendar className="w-3 h-3" /> Book
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl relative"
        style={{
          background: 'linear-gradient(135deg, #25D366, #128C7E)',
          boxShadow: '0 8px 30px rgba(37,211,102,0.45)',
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        aria-label="Chat on WhatsApp"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <WhatsAppIcon className="w-7 h-7" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Ping ring */}
        {!open && (
          <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-red-500 border-2 border-white flex items-center justify-center">
            <span className="text-white text-xs font-bold" style={{ fontSize: '8px' }}>1</span>
          </span>
        )}
      </motion.button>
    </div>
  )
}
