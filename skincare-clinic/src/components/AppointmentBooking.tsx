import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Calendar, MessageCircle, Video, CheckCircle2, AlertCircle, ChevronRight, ChevronLeft, User, Clock, FileText } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

interface FormData {
  fullName: string
  phone: string
  whatsapp: string
  email: string
  age: string
  gender: string
  treatment: string
  preferredDate: string
  preferredTime: string
  consultationType: string
  notes: string
}

const treatments = [
  'Acne & Acne Scar Treatment', 'Pigmentation Treatment', 'Skin Brightening',
  'Anti-Aging Treatments', 'Laser Treatments', 'Hair Care & Hair Loss',
  'Dermatology Consultation', 'Cosmetic Dermatology', 'Wart & Mole Removal',
  'Nail Disorders', 'Skin Infection Treatment', 'Pediatric Dermatology',
  'Other / General Consultation',
]

// Slot availability (mod #13) — 'available' | 'few' | 'full'
const timeSlots: { time: string; status: 'available' | 'few' | 'full' }[] = [
  { time: '9:00 AM', status: 'available' },
  { time: '9:30 AM', status: 'available' },
  { time: '10:00 AM', status: 'few' },
  { time: '10:30 AM', status: 'full' },
  { time: '11:00 AM', status: 'available' },
  { time: '11:30 AM', status: 'few' },
  { time: '12:00 PM', status: 'full' },
  { time: '2:00 PM', status: 'available' },
  { time: '2:30 PM', status: 'available' },
  { time: '3:00 PM', status: 'few' },
  { time: '3:30 PM', status: 'available' },
  { time: '4:00 PM', status: 'available' },
  { time: '4:30 PM', status: 'available' },
  { time: '5:00 PM', status: 'few' },
]

const slotColors = {
  available: { dot: '#22c55e', bg: '#f0fdf4', border: '#86efac', text: '#166534', label: 'Available' },
  few: { dot: '#f59e0b', bg: '#fffbeb', border: '#fcd34d', text: '#92400e', label: 'Few Left' },
  full: { dot: '#ef4444', bg: '#fef2f2', border: '#fca5a5', text: '#991b1b', label: 'Full' },
}

const steps = [
  { id: 1, label: 'Personal Info', icon: User },
  { id: 2, label: 'Treatment & Time', icon: Clock },
  { id: 3, label: 'Review & Confirm', icon: FileText },
]

const fieldClass = `w-full px-4 py-3 rounded-xl border transition-all duration-200 text-sm outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-gray-200 dark:border-gray-700 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 dark:focus:ring-rose-900`
const errorClass = 'text-red-500 text-xs mt-1 flex items-center gap-1'

export default function AppointmentBooking() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const { addToast } = useToast()

  // Local storage draft (mod #30)
  const [draft, setDraft, clearDraft] = useLocalStorage<Partial<FormData>>('appointment-draft', {})

  const { register, handleSubmit, formState: { errors }, watch, trigger, getValues } = useForm<FormData>({
    defaultValues: draft,
  })

  // Auto-save form to localStorage on change
  const watchedValues = watch()
  useEffect(() => {
    setDraft(watchedValues)
  }, [JSON.stringify(watchedValues)])

  const consultationType = watch('consultationType')
  const selectedTime = watch('preferredTime')

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1500))
    console.log('Appointment data:', data)
    setSubmitting(false)
    setSubmitted(true)
    clearDraft()
    addToast('success', '✅ Appointment booked! We\'ll confirm within 24 hours.', 6000)
  }

  const handleNextStep = async () => {
    let fields: (keyof FormData)[] = []
    if (currentStep === 1) fields = ['fullName', 'phone', 'email', 'age', 'gender']
    if (currentStep === 2) fields = ['treatment', 'preferredDate', 'preferredTime', 'consultationType']
    const valid = await trigger(fields)
    if (valid) setCurrentStep(s => s + 1)
  }

  const handleWhatsApp = () => {
    const msg = encodeURIComponent('Hello Dr. Vaishali Gaikwad, I would like to book an appointment at SkinCare Clinic.')
    window.open(`https://wa.me/917447665524?text=${msg}`, '_blank')
  }

  const stepVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
  }

  const [stepDir, setStepDir] = useState(1)
  const goNext = () => { setStepDir(1); handleNextStep() }
  const goPrev = () => { setStepDir(-1); setCurrentStep(s => s - 1) }

  return (
    <section
      id="appointment"
      className="section-padding relative overflow-hidden bg-white dark:bg-gray-950"
      ref={ref}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <span className="badge badge-rose mb-4">Book an Appointment</span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-5 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Journey to
              <span className="gradient-text block">Radiant Skin Starts Here</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              Book your consultation with Dr. Vaishali Gaikwad today. Choose your preferred date,
              time, and consultation type for a personalized treatment experience.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Calendar, label: 'Appointment Confirmed', sub: 'Within 24 hours', color: '#b76e79' },
                { icon: Video, label: 'Online Consultations', sub: 'Available Mon–Sat', color: '#1a5276' },
                { icon: MessageCircle, label: 'WhatsApp Support', sub: '+91 7447665524', color: '#25D366' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                  style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}20` }}>
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-gray-900 dark:text-white font-semibold text-sm">{item.label}</p>
                    <p className="text-gray-400 text-xs">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={handleWhatsApp}
              className="w-full py-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-3 transition-all duration-300 hover:opacity-90 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', boxShadow: '0 8px 25px rgba(37,211,102,0.3)' }}
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Appointment
            </motion.button>
          </motion.div>

          {/* Multi-step form (mod #14) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                background: 'white',
                boxShadow: '0 20px 60px rgba(183,110,121,0.1)',
                border: '1px solid rgba(183,110,121,0.1)',
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 px-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                  >
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Appointment Requested!
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Thank you! We'll confirm your appointment within 24 hours via phone or email.
                  </p>
                  <button onClick={() => { setSubmitted(false); setCurrentStep(1) }} className="btn-outline">
                    Book Another Appointment
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Step Progress Indicator */}
                  <div
                    className="px-8 pt-6 pb-4 border-b"
                    style={{ borderColor: 'rgba(183,110,121,0.1)' }}
                  >
                    <div className="flex items-center justify-between relative">
                      {/* Progress line */}
                      <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-100 z-0">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: 'linear-gradient(90deg, #b76e79, #d4a0a7)' }}
                          initial={{ width: '0%' }}
                          animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>

                      {steps.map((step) => {
                        const done = currentStep > step.id
                        const active = currentStep === step.id
                        return (
                          <div key={step.id} className="flex flex-col items-center gap-1.5 z-10">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300"
                              style={{
                                background: done ? 'linear-gradient(135deg, #b76e79, #8b4a52)' : active ? 'white' : '#f9fafb',
                                borderColor: done || active ? '#b76e79' : '#e5e7eb',
                                boxShadow: active ? '0 0 0 4px rgba(183,110,121,0.15)' : 'none',
                              }}
                            >
                              {done ? (
                                <CheckCircle2 className="w-4 h-4 text-white" />
                              ) : (
                                <step.icon className="w-4 h-4" style={{ color: active ? '#b76e79' : '#9ca3af' }} />
                              )}
                            </div>
                            <span className="text-xs font-medium hidden sm:block" style={{ color: active ? '#b76e79' : done ? '#6b7280' : '#9ca3af' }}>
                              {step.label}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="p-6 md:p-8">
                      <AnimatePresence mode="wait" custom={stepDir}>
                        {/* Step 1: Personal Info */}
                        {currentStep === 1 && (
                          <motion.div
                            key="step1"
                            custom={stepDir}
                            variants={stepVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.3 }}
                          >
                            <h3 className="text-lg font-bold text-gray-900 mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                              Personal Information
                            </h3>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="md:col-span-2">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Full Name *</label>
                                <input {...register('fullName', { required: 'Full name is required' })} placeholder="Your full name" className={fieldClass} />
                                {errors.fullName && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.fullName.message}</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Phone Number *</label>
                                <input {...register('phone', { required: 'Phone is required', pattern: { value: /^[0-9]{10}$/, message: 'Enter a valid 10-digit number' } })} placeholder="+91 XXXXXXXXXX" className={fieldClass} type="tel" />
                                {errors.phone && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.phone.message}</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">WhatsApp Number</label>
                                <input {...register('whatsapp')} placeholder="+91 XXXXXXXXXX" className={fieldClass} type="tel" />
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email Address *</label>
                                <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} placeholder="your@email.com" className={fieldClass} type="email" />
                                {errors.email && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.email.message}</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Age *</label>
                                <input {...register('age', { required: 'Age is required' })} placeholder="Your age" className={fieldClass} type="number" min="1" max="120" />
                                {errors.age && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.age.message}</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Gender *</label>
                                <select {...register('gender', { required: 'Please select gender' })} className={fieldClass}>
                                  <option value="">Select gender</option>
                                  <option value="female">Female</option>
                                  <option value="male">Male</option>
                                  <option value="other">Other</option>
                                  <option value="prefer-not">Prefer not to say</option>
                                </select>
                                {errors.gender && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.gender.message}</p>}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* Step 2: Treatment & Time */}
                        {currentStep === 2 && (
                          <motion.div
                            key="step2"
                            custom={stepDir}
                            variants={stepVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.3 }}
                          >
                            <h3 className="text-lg font-bold text-gray-900 mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                              Treatment & Scheduling
                            </h3>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Treatment Required *</label>
                                <select {...register('treatment', { required: 'Please select a treatment' })} className={fieldClass}>
                                  <option value="">Select treatment</option>
                                  {treatments.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                                {errors.treatment && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.treatment.message}</p>}
                              </div>

                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Preferred Date *</label>
                                <input {...register('preferredDate', { required: 'Please select a date' })} className={fieldClass} type="date" min={new Date().toISOString().split('T')[0]} />
                                {errors.preferredDate && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.preferredDate.message}</p>}
                              </div>

                              {/* Slot picker with availability (mod #13) */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Preferred Time Slot *</label>
                                  <div className="flex items-center gap-3 text-xs text-gray-400">
                                    {Object.entries(slotColors).map(([k, v]) => (
                                      <span key={k} className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full" style={{ background: v.dot }} />
                                        {v.label}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                                  {timeSlots.map((slot) => {
                                    const c = slotColors[slot.status]
                                    const isSelected = selectedTime === slot.time
                                    const isFull = slot.status === 'full'
                                    return (
                                      <label
                                        key={slot.time}
                                        className={`relative flex flex-col items-center p-2 rounded-xl border text-center transition-all duration-200 ${isFull ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
                                        style={{
                                          borderColor: isSelected ? '#b76e79' : c.border,
                                          background: isSelected ? 'linear-gradient(135deg, rgba(183,110,121,0.12), rgba(183,110,121,0.06))' : c.bg,
                                          boxShadow: isSelected ? '0 0 0 2px rgba(183,110,121,0.3)' : 'none',
                                        }}
                                      >
                                        <input
                                          type="radio"
                                          value={slot.time}
                                          disabled={isFull}
                                          {...register('preferredTime', { required: 'Please select a time slot' })}
                                          className="sr-only"
                                        />
                                        <span className="w-1.5 h-1.5 rounded-full mb-1" style={{ background: c.dot }} />
                                        <span className="text-xs font-semibold text-gray-700 leading-tight">{slot.time}</span>
                                        {isSelected && (
                                          <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 flex items-center justify-center"
                                          >
                                            <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                                          </motion.div>
                                        )}
                                      </label>
                                    )
                                  })}
                                </div>
                                {errors.preferredTime && <p className={errorClass}><AlertCircle className="w-3 h-3" /> {errors.preferredTime.message}</p>}
                              </div>

                              {/* Consultation Type */}
                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Consultation Type *</label>
                                <div className="grid grid-cols-2 gap-3">
                                  {[
                                    { value: 'clinic', label: 'Clinic Visit', icon: '🏥', sub: 'In-person consultation' },
                                    { value: 'video', label: 'Video Consultation', icon: '📹', sub: 'Online from home' },
                                  ].map(option => {
                                    const selected = consultationType === option.value
                                    return (
                                      <label
                                        key={option.value}
                                        className="relative cursor-pointer flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200"
                                        style={{
                                          borderColor: selected ? '#b76e79' : '#e5e7eb',
                                          background: selected ? 'rgba(183,110,121,0.05)' : 'white',
                                        }}
                                      >
                                        <input type="radio" value={option.value} {...register('consultationType', { required: true })} className="sr-only" />
                                        <span className="text-2xl">{option.icon}</span>
                                        <div>
                                          <p className="text-sm font-semibold text-gray-800">{option.label}</p>
                                          <p className="text-xs text-gray-400">{option.sub}</p>
                                        </div>
                                        {selected && <CheckCircle2 className="absolute top-2 right-2 w-4 h-4 text-rose-500" />}
                                      </label>
                                    )
                                  })}
                                </div>
                              </div>

                              <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Additional Notes</label>
                                <textarea {...register('notes')} placeholder="Any specific concerns or medical history..." rows={3} className={`${fieldClass} resize-none`} />
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* Step 3: Review */}
                        {currentStep === 3 && (
                          <motion.div
                            key="step3"
                            custom={stepDir}
                            variants={stepVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.3 }}
                          >
                            <h3 className="text-lg font-bold text-gray-900 mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                              Review & Confirm
                            </h3>
                            <div
                              className="rounded-2xl p-5 space-y-3 mb-5"
                              style={{ background: 'rgba(183,110,121,0.04)', border: '1px solid rgba(183,110,121,0.12)' }}
                            >
                              {[
                                { label: 'Patient Name', value: getValues('fullName') },
                                { label: 'Phone', value: getValues('phone') },
                                { label: 'Email', value: getValues('email') },
                                { label: 'Age / Gender', value: `${getValues('age')} / ${getValues('gender')}` },
                                { label: 'Treatment', value: getValues('treatment') },
                                { label: 'Appointment', value: `${getValues('preferredDate')} at ${getValues('preferredTime')}` },
                                { label: 'Consultation Type', value: getValues('consultationType') === 'clinic' ? '🏥 Clinic Visit' : '📹 Video Consultation' },
                              ].filter(r => r.value).map((row, i) => (
                                <div key={i} className="flex items-start justify-between gap-4">
                                  <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide flex-shrink-0">{row.label}</span>
                                  <span className="text-sm font-medium text-gray-800 text-right">{row.value}</span>
                                </div>
                              ))}
                            </div>
                            {getValues('notes') && (
                              <div className="rounded-xl p-3 bg-gray-50 mb-5">
                                <p className="text-xs text-gray-500 font-semibold mb-1">Notes</p>
                                <p className="text-sm text-gray-700">{getValues('notes')}</p>
                              </div>
                            )}
                            <p className="text-xs text-gray-400 mb-2">
                              By confirming, you agree to our privacy policy. Your data is secure and will not be shared.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Step navigation */}
                      <div className="flex gap-3 mt-6">
                        {currentStep > 1 && (
                          <button
                            type="button"
                            onClick={goPrev}
                            className="btn-outline flex items-center gap-2 !py-3"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                        )}

                        {currentStep < 3 ? (
                          <button
                            type="button"
                            onClick={goNext}
                            className="btn-primary flex-1 justify-center !py-3"
                          >
                            Continue
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <div className="flex-1 flex flex-col sm:flex-row gap-3">
                            <motion.button
                              type="submit"
                              disabled={submitting}
                              className="btn-primary flex-1 justify-center !py-3"
                              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                            >
                              {submitting ? (
                                <span className="flex items-center gap-2">
                                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                  </svg>
                                  Confirming...
                                </span>
                              ) : (
                                <><Calendar className="w-4 h-4" /> Confirm Booking</>
                              )}
                            </motion.button>
                            <motion.button
                              type="button"
                              onClick={handleWhatsApp}
                              className="flex-1 py-3 rounded-full font-semibold flex items-center justify-center gap-2 text-white"
                              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
                              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                            >
                              <MessageCircle className="w-4 h-4" />
                              WhatsApp
                            </motion.button>
                          </div>
                        )}
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
