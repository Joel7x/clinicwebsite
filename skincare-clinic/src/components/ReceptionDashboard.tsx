/**
 * ReceptionDashboard — admin queue control panel for clinic staff.
 * Controls: call next, mark complete, skip, recall, reset queue.
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SkipForward, CheckCircle2, Bell, RotateCcw,
  Users, Activity, Clock, ChevronDown, ChevronUp, Hash,
  ShieldCheck,
} from 'lucide-react'
import { useQueueStore } from '../hooks/useQueueStore'
import type { QueueAppointment } from '../hooks/useQueueStore'

const STATUS_COLORS: Record<QueueAppointment['status'], string> = {
  waiting: '#f59e0b',
  serving: '#3b82f6',
  completed: '#22c55e',
  skipped: '#ef4444',
}

const STATUS_LABELS: Record<QueueAppointment['status'], string> = {
  waiting: 'Waiting',
  serving: 'Serving',
  completed: 'Done',
  skipped: 'Skipped',
}

// Simple PIN lock for demo purposes
const ADMIN_PIN = '1234'

export default function ReceptionDashboard() {
  const {
    state, waitingList, completedList, next5Tokens,
    callNext, markCompleted, skipCurrent, recallToken, resetQueue,
  } = useQueueStore()

  const [unlocked, setUnlocked] = useState(false)
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState(false)
  const [showAllAppointments, setShowAllAppointments] = useState(false)
  const [resetConfirm, setResetConfirm] = useState(false)
  const [recallInput, setRecallInput] = useState('')
  const [busy, setBusy] = useState(false)

  const servingAppointment = state.appointments.find(a => a.status === 'serving')

  const run = async (fn: () => Promise<void>) => {
    setBusy(true)
    try { await fn() } finally { setBusy(false) }
  }

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pin === ADMIN_PIN) {
      setUnlocked(true)
      setPinError(false)
    } else {
      setPinError(true)
      setPin('')
    }
  }

  const handleReset = () => {
    if (resetConfirm) {
      run(resetQueue)
      setResetConfirm(false)
    } else {
      setResetConfirm(true)
    }
  }

  const handleRecall = () => {
    const num = parseInt(recallInput)
    if (!isNaN(num) && num > 0) {
      run(() => recallToken(num))
      setRecallInput('')
    }
  }

  // ── PIN Gate ──────────────────────────────────────────────────────────────
  if (!unlocked) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xs"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #1a3a5c, #1a5276)' }}
          >
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h3
            className="text-xl font-bold text-center text-gray-900 dark:text-white mb-1"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Reception Dashboard
          </h3>
          <p className="text-xs text-center text-gray-400 mb-6">
            Enter PIN to access queue controls
          </p>
          <form onSubmit={handlePinSubmit} className="space-y-3">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin}
              onChange={e => { setPin(e.target.value); setPinError(false) }}
              placeholder="Enter PIN"
              className={`w-full px-4 py-3.5 rounded-xl border-2 text-center text-lg font-bold tracking-[0.5em] outline-none transition-all
                ${pinError
                  ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-blue-400 dark:text-white'
                }`}
            />
            {pinError && (
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-red-500 text-xs text-center"
              >
                Incorrect PIN. Try again.
              </motion.p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl text-white font-bold transition-all"
              style={{ background: 'linear-gradient(135deg, #1a3a5c, #1a5276)', boxShadow: '0 8px 25px rgba(26,82,118,0.3)' }}
            >
              Unlock Dashboard
            </button>
            <p className="text-center text-xs text-gray-400">Demo PIN: 1234</p>
          </form>
        </motion.div>
      </div>
    )
  }

  // ── Main Dashboard ────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3
            className="text-lg font-bold text-gray-900 dark:text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Reception Control
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <button
          onClick={() => setUnlocked(false)}
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300"
        >
          Lock
        </button>
      </div>

      {/* Currently serving */}
      <motion.div
        className="rounded-2xl p-5 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0d1b2a, #1a3a5c)',
          boxShadow: '0 15px 40px rgba(26,82,118,0.3)',
        }}
      >
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(183,110,121,0.3), transparent)',
            backgroundSize: '200% 100%',
          }}
        />
        <p className="text-white/50 text-xs uppercase tracking-widest mb-1 relative z-10">Currently Serving</p>
        <AnimatePresence mode="wait">
          <motion.p
            key={state.currentServing}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="text-6xl font-black text-white relative z-10"
            style={{ textShadow: '0 0 30px rgba(183,110,121,0.5)' }}
          >
            {state.currentServing ? String(state.currentServing).padStart(2, '0') : '—'}
          </motion.p>
        </AnimatePresence>
        {servingAppointment && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white/60 text-sm mt-1 relative z-10"
          >
            {servingAppointment.fullName} · {servingAppointment.timeSlot}
          </motion.p>
        )}
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Waiting', value: waitingList.length, icon: Users, color: '#f59e0b' },
          { label: 'Completed', value: completedList.length, icon: Activity, color: '#22c55e' },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ background: `${s.color}10`, border: `1px solid ${s.color}25` }}
          >
            <s.icon className="w-5 h-5 flex-shrink-0" style={{ color: s.color }} />
            <div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={s.value}
                  initial={{ y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-2xl font-black"
                  style={{ color: s.color }}
                >
                  {s.value}
                </motion.p>
              </AnimatePresence>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Primary controls */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Queue Controls</p>
        <div className="grid grid-cols-2 gap-2">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => run(callNext)}
            disabled={waitingList.length === 0 || busy}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #1a5276, #1a3a5c)',
              color: 'white',
              boxShadow: waitingList.length > 0 ? '0 6px 20px rgba(26,82,118,0.3)' : 'none',
            }}
          >
            <Bell className="w-4 h-4" />
            Call Next
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => run(markCompleted)}
            disabled={!servingAppointment || busy}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #16a34a, #15803d)',
              color: 'white',
              boxShadow: servingAppointment ? '0 6px 20px rgba(22,163,74,0.3)' : 'none',
            }}
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark Done
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => run(skipCurrent)}
            disabled={!servingAppointment || busy}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-sm border-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed text-orange-600 border-orange-200 hover:bg-orange-50 dark:hover:bg-orange-900/20"
          >
            <SkipForward className="w-4 h-4" />
            Skip
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleReset}
            disabled={busy}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-sm border-2 transition-all disabled:opacity-40
              ${resetConfirm
                ? 'bg-red-500 text-white border-red-500 shadow-lg shadow-red-200'
                : 'text-red-500 border-red-200 hover:bg-red-50 dark:hover:bg-red-900/20'}`}
          >
            <RotateCcw className="w-4 h-4" />
            {resetConfirm ? 'Confirm Reset' : 'Reset Day'}
          </motion.button>
        </div>
        {resetConfirm && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-xs text-red-400 text-center"
          >
            Tap again to confirm — this will clear today's queue
          </motion.p>
        )}
      </div>

      {/* Recall token */}
      <div
        className="rounded-xl p-4"
        style={{ background: 'rgba(183,110,121,0.05)', border: '1px solid rgba(183,110,121,0.12)' }}
      >
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-1.5">
          <Hash className="w-3.5 h-3.5" /> Recall Specific Token
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            min="1"
            max="100"
            value={recallInput}
            onChange={e => setRecallInput(e.target.value)}
            placeholder="Token #"
            className="flex-1 px-3 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-sm font-bold outline-none focus:border-rose-400 bg-white dark:bg-gray-800 dark:text-white"
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleRecall}
            className="px-4 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
          >
            <Bell className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Next 5 tokens */}
      {next5Tokens.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Next in Queue
          </p>
          <div className="space-y-2">
            {next5Tokens.map((appt, i) => (
              <motion.div
                key={appt.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl"
                style={{ background: i === 0 ? 'rgba(183,110,121,0.08)' : 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.06)' }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
                    style={{
                      background: i === 0 ? 'linear-gradient(135deg, #b76e79, #8b4a52)' : '#f3f4f6',
                      color: i === 0 ? 'white' : '#374151',
                    }}
                  >
                    {appt.tokenNumber}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-white leading-none">{appt.fullName}</p>
                    <p className="text-xs text-gray-400">{appt.timeSlot}</p>
                  </div>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-lg"
                  style={{ background: `${STATUS_COLORS[appt.status]}15`, color: STATUS_COLORS[appt.status] }}
                >
                  {STATUS_LABELS[appt.status]}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* All appointments toggle */}
      {state.appointments.length > 0 && (
        <div>
          <button
            onClick={() => setShowAllAppointments(v => !v)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-400 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
            style={{ border: '1px solid rgba(0,0,0,0.08)' }}
          >
            <span>Today's Appointments ({state.appointments.length})</span>
            {showAllAppointments ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <AnimatePresence>
            {showAllAppointments && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-1.5 mt-2 max-h-64 overflow-y-auto pr-1">
                  {[...state.appointments]
                    .sort((a, b) => a.tokenNumber - b.tokenNumber)
                    .map(appt => (
                      <div
                        key={appt.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-sm"
                        style={{ background: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.04)' }}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                            {appt.tokenNumber}
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">{appt.fullName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">{appt.timeSlot}</span>
                          <span
                            className="text-xs px-1.5 py-0.5 rounded font-semibold"
                            style={{ background: `${STATUS_COLORS[appt.status]}20`, color: STATUS_COLORS[appt.status] }}
                          >
                            {STATUS_LABELS[appt.status]}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
