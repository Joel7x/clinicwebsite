/**
 * QuickAppointment — ultra-fast 4-field booking form (< 30 seconds)
 * Generates a token and shows confirmation with queue status.
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, Calendar, CheckCircle2, AlertCircle, Loader2, Hash } from 'lucide-react'
import { useQueueStore } from '../hooks/useQueueStore'
import type { QueueAppointment } from '../hooks/useQueueStore'



const fieldClass = `w-full px-4 py-3.5 rounded-xl border-2 transition-all duration-200 text-sm outline-none
  bg-white dark:bg-gray-800/80 text-gray-800 dark:text-white
  border-gray-200 dark:border-gray-700
  focus:border-rose-400 dark:focus:border-rose-500
  focus:ring-4 focus:ring-rose-100 dark:focus:ring-rose-900/30
  placeholder:text-gray-400`

interface FormErrors {
  fullName?: string
  phone?: string
  date?: string
  timeSlot?: string
}

interface Props {
  onBooked?: (appt: QueueAppointment) => void
}

export default function QuickAppointment({ onBooked }: Props) {
  const { bookAppointment, state } = useQueueStore()

  const [form, setForm] = useState({ fullName: '', phone: '', date: '', timeSlot: 'Walk-in' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [booked, setBooked] = useState<QueueAppointment | null>(null)

  const validate = (): boolean => {
    const errs: FormErrors = {}
    if (!form.fullName.trim()) errs.fullName = 'Please enter your full name'
    if (!/^[6-9]\d{9}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit mobile number'
    if (!form.date) errs.date = 'Please select a date'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const appt = await bookAppointment(form.fullName.trim(), form.phone, form.date, form.timeSlot)
      setBooked(appt)
      onBooked?.(appt)

      // Build WhatsApp message — direct send, no tracking line
      const formattedDate = new Date(appt.date + 'T00:00:00').toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
      const msg = encodeURIComponent(
        `Hello ${appt.fullName},\n\n` +
        `Your appointment with Dr. Vaishali Gaikwad has been confirmed. ✅\n\n` +
        `📅 Date: ${formattedDate}\n` +
        `🕐 Time: ${appt.timeSlot}\n` +
        `🎫 Token Number: ${appt.tokenNumber}\n` +
        `🔔 Currently Serving: ${state.currentServing || 'Queue not started yet'}\n\n` +
        `Thank you for choosing Dr. Vaishali's SkinCare Clinic! ✨`
      )
      // Open WhatsApp directly — href avoids popup blocker
      window.location.href = `https://wa.me/91${appt.phone}?text=${msg}`
    } catch (err) {
      console.error('Booking failed:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const reset = () => {
    setBooked(null)
    setForm({ fullName: '', phone: '', date: '', timeSlot: 'Walk-in' })
    setErrors({})
  }

  const today = new Date().toISOString().split('T')[0]

  if (booked) {
    const waitingAhead = state.appointments
      .filter(a => a.status === 'waiting' && a.tokenNumber < booked.tokenNumber).length
    const estimatedWait = waitingAhead * 15

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        className="text-center py-6 px-4"
      >
        {/* Token badge */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.15 }}
          className="relative inline-flex items-center justify-center mb-6"
        >
          <div
            className="w-32 h-32 rounded-full flex flex-col items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #b76e79, #8b4a52)',
              boxShadow: '0 0 0 8px rgba(183,110,121,0.15), 0 0 0 16px rgba(183,110,121,0.07)',
            }}
          >
            <span className="text-white/80 text-xs font-semibold uppercase tracking-widest">Token</span>
            <span className="text-white font-bold text-4xl leading-none">{booked.tokenNumber}</span>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute -top-1 -right-1 w-9 h-9 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
          >
            <CheckCircle2 className="w-5 h-5 text-white" />
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3
            className="text-2xl font-bold text-gray-900 dark:text-white mb-1"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Booked Successfully!
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            WhatsApp opened for <strong className="text-gray-700 dark:text-gray-300">+91 {booked.phone}</strong>
          </p>

          {/* Info cards */}
          <div className="grid grid-cols-2 gap-3 mb-6 text-left">
            {[
              { label: 'Patient', value: booked.fullName, icon: '👤' },
              { label: 'Time Slot', value: booked.timeSlot, icon: '🕐' },
              { label: 'Currently Serving', value: state.currentServing ? `#${state.currentServing}` : 'Not started', icon: '📢' },
              { label: 'Est. Wait Time', value: estimatedWait > 0 ? `~${estimatedWait} min` : 'You\'re next!', icon: '⏱️' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.07 }}
                className="rounded-xl p-3"
                style={{ background: 'rgba(183,110,121,0.06)', border: '1px solid rgba(183,110,121,0.12)' }}
              >
                <span className="text-base">{item.icon}</span>
                <p className="text-xs text-gray-400 mt-0.5">{item.label}</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mb-4">
            You are <strong className="text-rose-500">{waitingAhead}</strong> patient{waitingAhead !== 1 ? 's' : ''} ahead in queue
          </p>

          <button
            onClick={reset}
            className="text-sm text-rose-500 hover:text-rose-600 font-semibold underline underline-offset-2 transition-colors"
          >
            Book Another Appointment
          </button>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Full Name */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5">
          <User className="w-3.5 h-3.5" /> Full Name
        </label>
        <input
          value={form.fullName}
          onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
          placeholder="e.g. Rahul Sharma"
          className={fieldClass}
          autoComplete="name"
        />
        <AnimatePresence>
          {errors.fullName && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-500 text-xs mt-1 flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.fullName}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Number */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5">
          <Phone className="w-3.5 h-3.5" /> Mobile Number
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium select-none">+91</span>
          <input
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
            placeholder="XXXXXXXXXX"
            className={`${fieldClass} pl-12`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
          />
        </div>
        <AnimatePresence>
          {errors.phone && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-500 text-xs mt-1 flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.phone}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Date */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5">
          <Calendar className="w-3.5 h-3.5" /> Select Date
        </label>
        <input
          value={form.date}
          onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
          type="date"
          min={today}
          className={fieldClass}
        />
        <AnimatePresence>
          {errors.date && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-500 text-xs mt-1 flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.date}
            </motion.p>
          )}
        </AnimatePresence>
      </div>



      {/* Token preview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3 px-4 py-3 rounded-xl"
        style={{ background: 'rgba(183,110,121,0.06)', border: '1px solid rgba(183,110,121,0.15)' }}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
        >
          <Hash className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-gray-400">Your token will be</p>
          <p className="text-sm font-bold text-gray-800 dark:text-white">
            #{state.nextToken} · Queue position ~{state.appointments.filter(a => a.status === 'waiting').length + 1}
          </p>
        </div>
      </motion.div>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={submitting}
        whileHover={{ scale: submitting ? 1 : 1.01 }}
        whileTap={{ scale: submitting ? 1 : 0.98 }}
        className="w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2 transition-all duration-200"
        style={{
          background: submitting
            ? '#d4a0a7'
            : 'linear-gradient(135deg, #b76e79 0%, #8b4a52 100%)',
          boxShadow: submitting ? 'none' : '0 8px 25px rgba(183,110,121,0.4)',
        }}
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Booking your slot...
          </>
        ) : (
          <>
            <CheckCircle2 className="w-5 h-5" />
            Confirm Appointment & Get Token
          </>
        )}
      </motion.button>

      <p className="text-center text-xs text-gray-400">
        ⚡ Takes less than 30 seconds · WhatsApp opens instantly after booking
      </p>
    </form>
  )
}
