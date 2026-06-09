/**
 * TrackMyToken — patient self-service queue tracker.
 * Enter phone number → see live token status with auto-refresh.
 */
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Search, Clock, Users, Activity, RefreshCw, Loader2 } from 'lucide-react'
import { useQueueStore } from '../hooks/useQueueStore'
import LiveQueueBoard from './LiveQueueBoard'

export default function TrackMyToken() {
  const { state, getTokenInfo } = useQueueStore()
  const [phone, setPhone] = useState('')
  const [searched, setSearched] = useState(false)
  const [searching, setSearching] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  // Auto-refresh timestamp display every second
  useEffect(() => {
    const interval = setInterval(() => setLastRefresh(new Date()), 3000)
    return () => clearInterval(interval)
  }, [])

  const info = searched ? getTokenInfo(phone) : null

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[6-9]\d{9}$/.test(phone)) return
    setSearching(true)
    await new Promise(r => setTimeout(r, 600))
    setSearched(true)
    setSearching(false)
    setLastRefresh(new Date())
  }

  return (
    <section
      id="track-token"
      className="section-padding bg-gradient-to-br from-slate-50 via-white to-rose-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="badge badge-blue mb-4">Live Queue</span>
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Track Your Token
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto text-sm">
            Enter your mobile number to see your queue position, estimated wait time, and live updates.
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-400"
            />
            <span className="text-xs text-green-600 dark:text-green-400 font-semibold">
              Live · Updates every 3 seconds
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Left: Search + Result */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            {/* Search form */}
            <div
              className="rounded-3xl p-6"
              style={{
                background: 'white',
                boxShadow: '0 20px 60px rgba(183,110,121,0.1)',
                border: '1px solid rgba(183,110,121,0.1)',
              }}
            >
              <h3
                className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Find My Token
              </h3>
              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      value={phone}
                      onChange={e => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        setSearched(false)
                      }}
                      placeholder="Enter your 10-digit number"
                      type="tel"
                      inputMode="numeric"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-100 dark:focus:ring-rose-900/30 transition-all"
                    />
                  </div>
                </div>
                <motion.button
                  type="submit"
                  disabled={searching || phone.length < 10}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: 'linear-gradient(135deg, #b76e79, #8b4a52)',
                    boxShadow: phone.length === 10 ? '0 8px 25px rgba(183,110,121,0.35)' : 'none',
                  }}
                >
                  {searching ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Searching...</>
                  ) : (
                    <><Search className="w-4 h-4" /> Find My Token</>
                  )}
                </motion.button>
              </form>
            </div>

            {/* Result */}
            <AnimatePresence mode="wait">
              {searched && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="rounded-3xl overflow-hidden"
                  style={{
                    boxShadow: '0 20px 60px rgba(183,110,121,0.12)',
                    border: '1px solid rgba(183,110,121,0.12)',
                  }}
                >
                  {info ? (
                    <div>
                      {/* Token hero */}
                      <div
                        className="py-8 text-center relative overflow-hidden"
                        style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                      >
                        <motion.div
                          className="absolute inset-0 opacity-30"
                          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                          transition={{ duration: 6, repeat: Infinity }}
                          style={{
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                            backgroundSize: '200% 100%',
                          }}
                        />
                        <p className="text-white/70 text-xs uppercase tracking-widest mb-1">Your Token Number</p>
                        <motion.p
                          key={info.appt.tokenNumber}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className="text-7xl font-black text-white"
                          style={{ textShadow: '0 0 30px rgba(255,255,255,0.3)' }}
                        >
                          {String(info.appt.tokenNumber).padStart(2, '0')}
                        </motion.p>
                        <p className="text-white/60 text-sm mt-1">{info.appt.fullName}</p>
                      </div>

                      {/* Status details */}
                      <div className="bg-white dark:bg-gray-900 p-5 space-y-3">
                        {[
                          {
                            icon: Activity,
                            label: 'Currently Serving',
                            value: state.currentServing
                              ? `Token #${String(state.currentServing).padStart(2, '0')}`
                              : 'Not started',
                            color: '#1a5276',
                          },
                          {
                            icon: Users,
                            label: 'Patients Ahead',
                            value: `${info.aheadCount} patient${info.aheadCount !== 1 ? 's' : ''}`,
                            color: '#f59e0b',
                          },
                          {
                            icon: Clock,
                            label: 'Estimated Wait',
                            value: info.estimatedWait > 0
                              ? `~${info.estimatedWait} minutes`
                              : info.aheadCount === 0 ? 'You\'re next!' : 'Almost your turn',
                            color: '#22c55e',
                          },
                          {
                            icon: Clock,
                            label: 'Your Appointment',
                            value: info.appt.timeSlot,
                            color: '#b76e79',
                          },
                        ].map((item, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.07 }}
                            className="flex items-center justify-between py-2.5 border-b border-gray-50 dark:border-gray-800 last:border-0"
                          >
                            <div className="flex items-center gap-2.5">
                              <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ background: `${item.color}15` }}
                              >
                                <item.icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                              </div>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{item.label}</span>
                            </div>
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={item.value}
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm font-bold text-gray-800 dark:text-white"
                              >
                                {item.value}
                              </motion.span>
                            </AnimatePresence>
                          </motion.div>
                        ))}
                      </div>

                      {/* Status badge */}
                      <div className="bg-white dark:bg-gray-900 px-5 pb-5">
                        <div
                          className={`w-full py-3 rounded-xl text-center text-sm font-bold ${
                            info.appt.status === 'serving'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {info.appt.status === 'serving'
                            ? '🔔 It\'s your turn — please proceed to the counter!'
                            : `⏳ Please wait · Auto-updating every 3 seconds`}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-gray-900 py-10 text-center px-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3"
                        style={{ background: 'rgba(183,110,121,0.08)' }}
                      >
                        <Search className="w-7 h-7 text-rose-300" />
                      </div>
                      <h4 className="font-bold text-gray-800 dark:text-white mb-1">No Token Found</h4>
                      <p className="text-gray-400 text-sm">
                        No active appointment found for this number today.
                        <br />
                        Please book an appointment first.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Last refresh */}
            {searched && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-xs text-gray-400 flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3 h-3" />
                Last updated: {lastRefresh.toLocaleTimeString('en-IN')}
              </motion.p>
            )}
          </motion.div>

          {/* Right: Live queue board */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="rounded-3xl p-6"
              style={{
                background: 'white',
                boxShadow: '0 20px 60px rgba(26,82,118,0.08)',
                border: '1px solid rgba(26,82,118,0.08)',
              }}
            >
              <h3
                className="text-lg font-bold text-gray-900 mb-5"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Live Queue Board
              </h3>
              <LiveQueueBoard myToken={info?.appt.tokenNumber} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
