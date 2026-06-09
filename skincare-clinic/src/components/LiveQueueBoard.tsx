/**
 * LiveQueueBoard — digital queue display for patients.
 * Shows currently serving token, your token, patients ahead, estimated wait.
 * Auto-refreshes every 3 seconds via the queue store polling.
 */
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Users, Bell, Activity } from 'lucide-react'
import { useQueueStore } from '../hooks/useQueueStore'
import type { QueueAppointment } from '../hooks/useQueueStore'

interface Props {
  myToken?: number    // patient's own token number (if known)
}

export default function LiveQueueBoard({ myToken }: Props) {
  const { state, waitingList, completedList } = useQueueStore()

  const aheadCount = myToken
    ? waitingList.filter(a => a.tokenNumber < myToken).length
    : 0

  const estimatedWait = aheadCount * 15

  const myAppointment: QueueAppointment | undefined = myToken
    ? state.appointments.find(a => a.tokenNumber === myToken)
    : undefined

  const isServing = myAppointment?.status === 'serving'
  const isCompleted = myAppointment?.status === 'completed'

  return (
    <div className="space-y-4">
      {/* Currently Serving — hero card */}
      <motion.div
        layout
        className="relative overflow-hidden rounded-2xl p-6 text-center"
        style={{
          background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 50%, #1a5276 100%)',
          boxShadow: '0 20px 50px rgba(26,82,118,0.35)',
        }}
      >
        {/* Animated glow rings */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-white/10"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-white/5"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.05, 0.2] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
          />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-400"
            />
            <span className="text-white/60 text-xs font-semibold uppercase tracking-[3px]">Now Serving</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={state.currentServing}
              initial={{ scale: 0.5, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            >
              {state.currentServing ? (
                <span
                  className="text-7xl font-black text-white block leading-none"
                  style={{ textShadow: '0 0 40px rgba(183,110,121,0.6)' }}
                >
                  {String(state.currentServing).padStart(2, '0')}
                </span>
              ) : (
                <span className="text-3xl font-bold text-white/50 block">—</span>
              )}
            </motion.div>
          </AnimatePresence>

          {state.currentServing === 0 && (
            <p className="text-white/40 text-xs mt-2">Queue not started yet</p>
          )}
        </div>
      </motion.div>

      {/* My Token card — shown when myToken is provided */}
      {myToken && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl p-5 border-2 ${isServing ? 'border-green-400' : isCompleted ? 'border-gray-200' : 'border-rose-300'}`}
            style={{
              background: isServing
                ? 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(34,197,94,0.04))'
                : isCompleted
                ? 'rgba(243,244,246,0.5)'
                : 'linear-gradient(135deg, rgba(183,110,121,0.08), rgba(183,110,121,0.04))',
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-0.5">Your Token</p>
                <p
                  className="text-4xl font-black"
                  style={{ color: isServing ? '#22c55e' : isCompleted ? '#9ca3af' : '#b76e79' }}
                >
                  {String(myToken).padStart(2, '0')}
                </p>
                {myAppointment && (
                  <p className="text-xs text-gray-400 mt-1">{myAppointment.timeSlot}</p>
                )}
              </div>
              <div className="text-right">
                {isServing ? (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="px-4 py-2 rounded-full bg-green-500 text-white text-sm font-bold"
                  >
                    🔔 Your Turn!
                  </motion.div>
                ) : isCompleted ? (
                  <span className="px-4 py-2 rounded-full bg-gray-200 text-gray-500 text-sm font-semibold">
                    ✅ Done
                  </span>
                ) : (
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800 dark:text-white">{aheadCount}</p>
                    <p className="text-xs text-gray-400">ahead of you</p>
                  </div>
                )}
              </div>
            </div>

            {!isServing && !isCompleted && (
              <div className="mt-3 pt-3 border-t border-rose-100 dark:border-gray-700 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                <p className="text-xs text-gray-500">
                  {estimatedWait > 0
                    ? `Estimated wait: ~${estimatedWait} minutes`
                    : aheadCount === 0
                    ? 'You\'re next in queue!'
                    : 'Almost your turn'}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            icon: Users,
            value: waitingList.length,
            label: 'Waiting',
            color: '#b76e79',
          },
          {
            icon: Activity,
            value: completedList.length,
            label: 'Completed',
            color: '#22c55e',
          },
          {
            icon: Bell,
            value: state.nextToken - 1,
            label: 'Total Today',
            color: '#1a5276',
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl p-3 text-center"
            style={{ background: `${stat.color}08`, border: `1px solid ${stat.color}20` }}
          >
            <stat.icon className="w-4 h-4 mx-auto mb-1" style={{ color: stat.color }} />
            <AnimatePresence mode="wait">
              <motion.p
                key={stat.value}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-xl font-black"
                style={{ color: stat.color }}
              >
                {stat.value}
              </motion.p>
            </AnimatePresence>
            <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Next 5 tokens queue */}
      {waitingList.length > 0 && (
        <div
          className="rounded-xl p-4"
          style={{ background: 'rgba(183,110,121,0.04)', border: '1px solid rgba(183,110,121,0.1)' }}
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
            Up Next
          </p>
          <div className="flex gap-2 flex-wrap">
            {waitingList.slice(0, 5).map((appt, i) => (
              <motion.div
                key={appt.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.06, type: 'spring' }}
                className="flex flex-col items-center px-3 py-2 rounded-xl"
                style={{
                  background: appt.tokenNumber === myToken
                    ? 'linear-gradient(135deg, #b76e79, #8b4a52)'
                    : 'white',
                  border: appt.tokenNumber === myToken
                    ? '2px solid #b76e79'
                    : '1px solid #e5e7eb',
                  boxShadow: i === 0 ? '0 4px 15px rgba(183,110,121,0.2)' : 'none',
                }}
              >
                <span
                  className="text-lg font-black leading-none"
                  style={{ color: appt.tokenNumber === myToken ? 'white' : '#374151' }}
                >
                  {String(appt.tokenNumber).padStart(2, '0')}
                </span>
                <span
                  className="text-xs mt-0.5"
                  style={{ color: appt.tokenNumber === myToken ? 'rgba(255,255,255,0.8)' : '#9ca3af' }}
                >
                  {appt.timeSlot}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {waitingList.length === 0 && completedList.length === 0 && (
        <div className="text-center py-4">
          <p className="text-gray-400 text-sm">No appointments in queue yet</p>
        </div>
      )}
    </div>
  )
}
