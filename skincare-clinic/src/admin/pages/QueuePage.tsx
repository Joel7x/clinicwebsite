import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, CheckCircle2, SkipForward, RotateCcw, Hash, Users, Activity, AlertTriangle, Wifi, WifiOff } from 'lucide-react'
import { useQueueStore } from '../../hooks/useQueueStore'

export default function QueuePage() {
  const {
    state, waitingList, completedList, connected,
    callNext, markCompleted, skipCurrent, recallToken, resetQueue,
  } = useQueueStore()

  const [recallInput, setRecallInput] = useState('')
  const [resetConfirm, setResetConfirm] = useState(false)
  const [busy, setBusy] = useState(false)

  const servingAppt = state.appointments.find(a => a.status === 'serving')

  const run = async (fn: () => Promise<void>) => {
    setBusy(true)
    try { await fn() } finally { setBusy(false) }
  }

  const handleReset = () => {
    if (resetConfirm) { run(resetQueue); setResetConfirm(false) }
    else setResetConfirm(true)
  }

  const handleRecall = () => {
    const n = parseInt(recallInput)
    if (!isNaN(n) && n > 0) { run(() => recallToken(n)); setRecallInput('') }
  }

  return (
    <div className="space-y-6">
      {/* Firebase connection badge */}
      <div className="flex items-center gap-2">
        {connected ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
            <Wifi className="w-3.5 h-3.5" />
            Firebase Live — Real-time sync active
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
            <WifiOff className="w-3.5 h-3.5" />
            Offline — Using local data
          </span>
        )}
        {busy && (
          <span className="text-xs text-gray-400 animate-pulse">Syncing…</span>
        )}
      </div>
      {/* Current serving — hero */}
      <div className="grid lg:grid-cols-5 gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 rounded-2xl relative overflow-hidden p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 50%, #1a5276 100%)',
            boxShadow: '0 20px 60px rgba(26,82,118,0.35)',
          }}
        >
          {/* Glow rings */}
          <motion.div
            className="absolute inset-0 rounded-full opacity-20"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(183,110,121,0.4), transparent 70%)' }}
          />
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-green-400"
              />
              <span className="text-white/60 text-xs font-semibold uppercase tracking-[3px]">Now Serving</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={state.currentServing}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <span
                  className="text-[88px] font-black text-white block leading-none"
                  style={{ textShadow: '0 0 60px rgba(183,110,121,0.5)' }}
                >
                  {state.currentServing ? String(state.currentServing).padStart(2, '0') : '—'}
                </span>
              </motion.div>
            </AnimatePresence>
            {servingAppt && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 space-y-1">
                <p className="text-white font-semibold text-lg">{servingAppt.fullName}</p>
                <p className="text-white/50 text-sm">{servingAppt.timeSlot}</p>
                {servingAppt.phone && (
                  <a href={`tel:${servingAppt.phone}`}
                    className="inline-flex items-center gap-1.5 text-white/60 text-xs hover:text-white transition-colors mt-1">
                    📞 {servingAppt.phone}
                  </a>
                )}
              </motion.div>
            )}
            {!state.currentServing && (
              <p className="text-white/40 text-sm mt-2">No patient being served</p>
            )}
          </div>
        </motion.div>

        {/* Stats + controls */}
        <div className="lg:col-span-3 space-y-4">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Users,     label: 'Waiting',   value: waitingList.length,   color: '#f59e0b' },
              { icon: Activity,  label: 'Completed', value: completedList.length, color: '#22c55e' },
              { icon: Hash,      label: 'Total Today', value: state.nextToken - 1, color: '#b76e79' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-4 text-center"
                style={{ background: `${s.color}10`, border: `1px solid ${s.color}25` }}>
                <s.icon className="w-5 h-5 mx-auto mb-1" style={{ color: s.color }} />
                <AnimatePresence mode="wait">
                  <motion.p key={s.value} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-black" style={{ color: s.color }}>
                    {s.value}
                  </motion.p>
                </AnimatePresence>
                <p className="text-xs text-gray-400 font-medium">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Control buttons */}
          <div className="rounded-2xl bg-white dark:bg-gray-900 p-4"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Queue Controls</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Call Next', icon: Bell,          action: () => run(callNext),     disabled: waitingList.length === 0 || busy,  style: { background: 'linear-gradient(135deg, #1a5276, #0d1b2a)', color: 'white', shadow: '0 6px 20px rgba(26,82,118,0.3)' } },
                { label: 'Mark Done', icon: CheckCircle2,  action: () => run(markCompleted), disabled: !servingAppt || busy,             style: { background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: 'white', shadow: '0 6px 20px rgba(34,197,94,0.3)' } },
                { label: 'Skip',      icon: SkipForward,   action: () => run(skipCurrent),  disabled: !servingAppt || busy,             style: { background: 'transparent', color: '#d97706', border: '2px solid #fcd34d', shadow: 'none' } },
                { label: resetConfirm ? 'Confirm Reset' : 'Reset Day', icon: RotateCcw, action: handleReset, disabled: busy,
                  style: resetConfirm
                    ? { background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: 'white', shadow: '0 6px 20px rgba(239,68,68,0.3)' }
                    : { background: 'transparent', color: '#ef4444', border: '2px solid #fca5a5', shadow: 'none' }
                },
              ].map((btn, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.97 }}
                  onClick={btn.action}
                  disabled={btn.disabled}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ ...btn.style, boxShadow: btn.style.shadow } as React.CSSProperties}
                >
                  <btn.icon className="w-4 h-4" />
                  {btn.label}
                </motion.button>
              ))}
            </div>
            {resetConfirm && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex items-center gap-2 mt-2 text-xs text-orange-500 bg-orange-50 dark:bg-orange-900/20 px-3 py-2 rounded-lg">
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                This will clear all today's queue data. Tap again to confirm.
              </motion.div>
            )}
          </div>

          {/* Recall */}
          <div className="rounded-2xl bg-white dark:bg-gray-900 p-4"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Recall Specific Token</p>
            <div className="flex gap-2">
              <input
                type="number" min="1" max="100"
                value={recallInput}
                onChange={e => setRecallInput(e.target.value)}
                placeholder="Enter token number"
                className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-bold outline-none focus:border-rose-400 bg-white dark:bg-gray-800 dark:text-white"
              />
              <motion.button whileTap={{ scale: 0.96 }} onClick={handleRecall}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
                Recall
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Waiting queue grid */}
      <div className="rounded-2xl bg-white dark:bg-gray-900 p-5"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 dark:text-white text-sm">Waiting Queue</h3>
          <span className="text-xs text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-lg font-semibold">
            {waitingList.length} waiting
          </span>
        </div>

        {waitingList.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            <AnimatePresence>
              {waitingList.map((appt, i) => (
                <motion.div
                  key={appt.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ delay: i * 0.04, type: 'spring' }}
                  className="rounded-xl p-3 text-center cursor-pointer hover:shadow-md transition-all"
                  style={{
                    background: i === 0 ? 'linear-gradient(135deg, rgba(183,110,121,0.12), rgba(183,110,121,0.06))' : 'rgba(0,0,0,0.02)',
                    border: i === 0 ? '2px solid rgba(183,110,121,0.3)' : '1px solid rgba(0,0,0,0.06)',
                  }}
                  onClick={() => run(() => recallToken(appt.tokenNumber))}
                  title="Click to recall this patient"
                >
                  <span className="text-2xl font-black leading-none block"
                    style={{ color: i === 0 ? '#b76e79' : '#374151' }}>
                    {String(appt.tokenNumber).padStart(2, '0')}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium truncate">{appt.fullName.split(' ')[0]}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{appt.timeSlot}</p>
                  {i === 0 && (
                    <span className="text-[9px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-full mt-1 inline-block">
                      NEXT
                    </span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-12 text-center text-gray-400 text-sm">
            <Hash className="w-8 h-8 mx-auto mb-2 opacity-30" />
            No patients waiting
          </div>
        )}
      </div>

      {/* Completed today */}
      {completedList.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-4">
            Completed Today ({completedList.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {completedList.map(appt => (
              <div key={appt.id} className="rounded-xl p-2.5 text-center"
                style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
                <span className="text-lg font-black text-green-600 leading-none block">
                  {String(appt.tokenNumber).padStart(2, '0')}
                </span>
                <p className="text-xs text-gray-400 mt-0.5 truncate">{appt.fullName.split(' ')[0]}</p>
                <CheckCircle2 className="w-3 h-3 text-green-500 mx-auto mt-1" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
