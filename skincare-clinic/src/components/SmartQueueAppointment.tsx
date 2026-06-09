/**
 * SmartQueueAppointment — main appointment section.
 * Tabs: Quick Book | Live Queue | Reception
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CalendarCheck, Tv2, Zap } from 'lucide-react'
import QuickAppointment from './QuickAppointment'
import LiveQueueBoard from './LiveQueueBoard'
import ReceptionDashboard from './ReceptionDashboard'
import type { QueueAppointment } from '../hooks/useQueueStore'

type Tab = 'book' | 'queue' | 'admin'

const TABS: { id: Tab; label: string; icon: typeof CalendarCheck; desc: string }[] = [
  { id: 'book',  label: 'Quick Book', icon: Zap,  desc: 'Book in < 30 sec' },
  { id: 'queue', label: 'Live Queue', icon: Tv2,  desc: 'Real-time display' },
]

export default function SmartQueueAppointment() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [activeTab, setActiveTab] = useState<Tab>('book')
  const [myToken, setMyToken] = useState<number | undefined>()

  const handleBooked = (appt: QueueAppointment) => {
    setMyToken(appt.tokenNumber)
    // Switch to queue board after booking so patient sees their position
    setTimeout(() => setActiveTab('queue'), 1200)
  }

  return (
    <section
      id="appointment"
      className="section-padding relative overflow-hidden bg-gradient-to-br from-white via-rose-50/20 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
      ref={ref}
    >
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #1a5276, transparent)' }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="badge badge-rose mb-4">Smart Queue System</span>
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Book Fast.
            <span className="gradient-text"> Track Live.</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto text-sm leading-relaxed">
            Get your token in under 30 seconds. Watch your queue position in real-time.
            No waiting room anxiety — you'll know exactly when it's your turn.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center mb-8"
        >
          <div
            className="inline-flex p-1.5 rounded-2xl gap-1"
            style={{
              background: 'rgba(183,110,121,0.06)',
              border: '1px solid rgba(183,110,121,0.12)',
            }}
          >
            {TABS.map(tab => {
              const isActive = activeTab === tab.id
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileTap={{ scale: 0.97 }}
                  className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200"
                  style={{
                    color: isActive ? 'white' : '#6b7280',
                    zIndex: 1,
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <tab.icon className="w-4 h-4 relative z-10 flex-shrink-0" />
                  <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  <span className="relative z-10 text-xs font-normal opacity-70 hidden lg:inline">
                    · {tab.desc}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Tab content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="max-w-2xl mx-auto"
        >
          <div
            className="rounded-3xl overflow-hidden"
            style={{
              background: 'white',
              boxShadow: '0 25px 70px rgba(183,110,121,0.12)',
              border: '1px solid rgba(183,110,121,0.1)',
            }}
          >
            <AnimatePresence mode="wait">
              {activeTab === 'book' && (
                <motion.div
                  key="book"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 md:p-8"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                    >
                      <CalendarCheck className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3
                        className="text-lg font-bold text-gray-900"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        Quick Appointment
                      </h3>
                      <p className="text-xs text-gray-400">4 fields · under 30 seconds</p>
                    </div>
                  </div>
                  <QuickAppointment onBooked={handleBooked} />
                </motion.div>
              )}

              {activeTab === 'queue' && (
                <motion.div
                  key="queue"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 md:p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #1a3a5c, #1a5276)' }}
                    >
                      <Tv2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3
                        className="text-lg font-bold text-gray-900"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        Live Queue Board
                      </h3>
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <motion.span
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                        />
                        Auto-updates every 3 seconds
                      </p>
                    </div>
                  </div>
                  <LiveQueueBoard myToken={myToken} />
                  {myToken && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 text-center"
                    >
                      <button
                        onClick={() => setMyToken(undefined)}
                        className="text-xs text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
                      >
                        Clear my token
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {activeTab === 'admin' && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 md:p-8"
                >
                  <ReceptionDashboard />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Feature chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {[
            '⚡ Token in < 30s',
            '🔔 WhatsApp Confirmation',
            '📺 Live Queue Board',
            '🔄 Auto Daily Reset',
            '📱 Mobile Friendly',
            '🔒 PIN-Protected Admin',
          ].map((chip, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.45 + i * 0.05 }}
              className="text-xs font-medium px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(183,110,121,0.07)',
                border: '1px solid rgba(183,110,121,0.15)',
                color: '#8b4a52',
              }}
            >
              {chip}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
