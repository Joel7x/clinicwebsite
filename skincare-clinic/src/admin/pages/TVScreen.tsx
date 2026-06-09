/**
 * TVScreen — full-screen live queue display for waiting area TV.
 * Auto-refreshes via queue store polling every 3 seconds.
 */
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQueueStore } from '../../hooks/useQueueStore'

export default function TVScreen() {
  const { state, waitingList, completedList } = useQueueStore()

  // Full screen hint
  useEffect(() => {
    document.title = 'Live Queue — SkinCare Clinic'
  }, [])

  const next5 = waitingList.slice(0, 5)

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 40%, #1a5276 80%, #0d1b2a 100%)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-12 pt-8 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/20 flex-shrink-0"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
            <img
              src="/Doc Image.jpg"
              alt="Dr. Vaishali Gaikwad"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-none">Dr. Vaishali's SkinCare Clinic</p>
            <p className="text-white/50 text-sm">Live Queue Display</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-white/60 text-sm">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <Clock />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-12 pb-12 gap-10">
        {/* Current token — hero */}
        <div className="text-center">
          <motion.p
            className="text-white/50 text-xl font-semibold uppercase tracking-[6px] mb-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            Now Serving
          </motion.p>

          <div className="relative inline-block">
            {/* Glow rings */}
            {state.currentServing > 0 && (
              <>
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  style={{ background: 'radial-gradient(circle, rgba(183,110,121,0.4), transparent)' }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0, 0.1] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  style={{ background: 'radial-gradient(circle, rgba(183,110,121,0.3), transparent)' }}
                />
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={state.currentServing}
                initial={{ scale: 0.5, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.5, opacity: 0, y: -20 }}
                transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                className="relative z-10 px-16 py-8 rounded-3xl"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(20px)',
                  minWidth: '300px',
                }}
              >
                {state.currentServing ? (
                  <span
                    className="text-[140px] font-black text-white leading-none block"
                    style={{ textShadow: '0 0 80px rgba(183,110,121,0.8)' }}
                  >
                    {String(state.currentServing).padStart(2, '0')}
                  </span>
                ) : (
                  <span className="text-7xl font-bold text-white/30 block py-6">—</span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Serving patient name */}
          {(() => {
            const s = state.appointments.find(a => a.status === 'serving')
            return s ? (
              <motion.p
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white/60 text-2xl mt-4 font-semibold"
              >
                {s.fullName}
              </motion.p>
            ) : null
          })()}
        </div>

        {/* Divider */}
        <div className="w-px h-1 bg-white/10 rounded-full" />

        {/* Next tokens */}
        <div className="text-center w-full max-w-3xl">
          <p className="text-white/40 text-sm uppercase tracking-[4px] font-semibold mb-6">Next Tokens</p>
          <div className="flex items-center justify-center gap-4">
            {next5.length > 0 ? (
              next5.map((appt, i) => (
                <motion.div
                  key={appt.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  className="flex flex-col items-center px-6 py-5 rounded-2xl"
                  style={{
                    background: i === 0 ? 'rgba(183,110,121,0.2)' : 'rgba(255,255,255,0.06)',
                    border: i === 0 ? '1px solid rgba(183,110,121,0.4)' : '1px solid rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(10px)',
                    minWidth: '100px',
                  }}
                >
                  <span
                    className="text-5xl font-black leading-none"
                    style={{ color: i === 0 ? '#d4a0a7' : 'rgba(255,255,255,0.6)' }}
                  >
                    {String(appt.tokenNumber).padStart(2, '0')}
                  </span>
                  <span className="text-white/30 text-xs mt-2 font-medium">{appt.timeSlot}</span>
                  {i === 0 && (
                    <span className="text-[10px] font-bold text-rose-300 bg-rose-900/30 px-2 py-0.5 rounded-full mt-2 uppercase tracking-wide">
                      Next
                    </span>
                  )}
                </motion.div>
              ))
            ) : (
              <p className="text-white/30 text-xl">No patients in queue</p>
            )}
          </div>
        </div>

        {/* Footer stats */}
        <div className="flex items-center gap-12 mt-4">
          {[
            { label: 'Waiting', value: waitingList.length },
            { label: 'Completed', value: completedList.length },
            { label: 'Total Today', value: state.nextToken - 1 },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <AnimatePresence mode="wait">
                <motion.p key={s.value} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="text-4xl font-black text-white">
                  {s.value}
                </motion.p>
              </AnimatePresence>
              <p className="text-white/40 text-sm font-medium uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live indicator */}
      <div className="flex items-center justify-center gap-2 pb-6">
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-green-400"
        />
        <span className="text-white/40 text-xs font-medium uppercase tracking-widest">Live · Auto-updates every 3 seconds</span>
      </div>
    </div>
  )
}

function Clock() {
  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  // We use a simple approach — no useEffect to avoid rerenders in this simplified version
  return <p className="text-white font-bold text-xl">{timeStr}</p>
}
