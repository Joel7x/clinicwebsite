/**
 * useAdminStore — hybrid Firebase + localStorage admin data store.
 *
 * Firebase Realtime DB (real-time, multi-device):
 *   admin/appointments/<id>   — appointment records
 *   admin/patients/<id>       — patient records
 *
 * localStorage (single-device, no cross-device sync needed):
 *   treatments, settings, staff, reviews, notifications,
 *   blockedDates, schedule
 *
 * This keeps Firebase reads/writes focused on the data that truly
 * needs real-time cross-device visibility.
 */
import { useState, useEffect, useCallback, createContext, useContext } from 'react'
import {
  ref, onValue, set, update, remove,
} from 'firebase/database'
import { db } from '../lib/firebase'
import type {
  Patient, Appointment, Treatment, ClinicSettings,
  Review, StaffMember, Notification, BlockedDate, DoctorSchedule,
  AppointmentStatus,
} from './types'

// ── localStorage helpers ───────────────────────────────────────────────────
function lsLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch { return fallback }
}
function lsSave<T>(key: string, value: T) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ }
}
function uid() { return Math.random().toString(36).slice(2) + Date.now() }

const today = new Date().toISOString().split('T')[0]

// ── Firebase paths ─────────────────────────────────────────────────────────
const fbApptRef  = () => ref(db, 'admin/appointments')
const fbApptById = (id: string) => ref(db, `admin/appointments/${id}`)
const fbPatRef   = () => ref(db, 'admin/patients')
const fbPatById  = (id: string) => ref(db, `admin/patients/${id}`)

// ── Seed data (localStorage) ───────────────────────────────────────────────
const SEED_TREATMENTS: Treatment[] = [
  { id: 'tr1', name: 'Acne & Scar Treatment',  description: 'Advanced acne treatment with targeted therapies',    price: 1500,  duration: 45, category: 'Medical',  isActive: true, createdAt: today },
  { id: 'tr2', name: 'PRP Therapy',             description: 'Platelet Rich Plasma for hair & skin rejuvenation', price: 4500,  duration: 60, category: 'Advanced', isActive: true, createdAt: today },
  { id: 'tr3', name: 'Laser Hair Removal',      description: 'Permanent hair reduction using advanced laser',     price: 3000,  duration: 45, category: 'Laser',    isActive: true, createdAt: today },
  { id: 'tr4', name: 'Chemical Peel',           description: 'Exfoliating treatment for glowing skin',            price: 1800,  duration: 30, category: 'Facial',   isActive: true, createdAt: today },
  { id: 'tr5', name: 'Botox',                   description: 'Anti-wrinkle injections for youthful appearance',   price: 8000,  duration: 30, category: 'Cosmetic', isActive: true, createdAt: today },
  { id: 'tr6', name: 'Dermal Fillers',          description: 'Volume restoration and contouring with fillers',    price: 12000, duration: 45, category: 'Cosmetic', isActive: true, createdAt: today },
  { id: 'tr7', name: 'Skin Brightening Facial', description: 'Deep cleansing and brightening facial treatment',   price: 1200,  duration: 60, category: 'Facial',   isActive: true, createdAt: today },
  { id: 'tr8', name: 'Hair Loss Treatment',     description: 'Comprehensive treatment plan for hair thinning',   price: 2500,  duration: 45, category: 'Hair',     isActive: true, createdAt: today },
]

const SEED_SETTINGS: ClinicSettings = {
  clinicName: "Dr. Vaishali's SkinCare Clinic",
  address: 'Pune, Maharashtra, India',
  phone: '+91 98765 43210',
  email: 'clinic@drvaishali.com',
  doctorName: 'Dr. Vaishali Gaikwad',
  doctorQualification: 'MBBS, MD (Dermatology)',
  doctorExperience: '12+ Years',
  instagram: 'https://instagram.com/drvaishali',
  facebook: 'https://facebook.com/drvaishali',
  whatsapp: '9876543210',
  maxDailyPatients: 50,
  consultationFee: 500,
  videoConsultationFee: 800,
}

const SEED_REVIEWS: Review[] = [
  { id: 'r1', patientName: 'Priya S.',  rating: 5, message: 'Amazing results! My acne scars are significantly reduced. Dr. Vaishali is very professional.', date: today, status: 'approved', treatment: 'Acne Treatment' },
  { id: 'r2', patientName: 'Rahul V.',  rating: 5, message: 'PRP therapy worked wonders for my hair. Highly recommend this clinic!',                        date: today, status: 'featured', treatment: 'PRP Therapy' },
  { id: 'r3', patientName: 'Ananya P.', rating: 4, message: 'Very clean clinic and caring staff. The treatment showed good results.',                        date: today, status: 'pending',  treatment: 'Chemical Peel' },
  { id: 'r4', patientName: 'Kavita D.', rating: 5, message: 'Best dermatologist in Pune! The laser treatment was painless and effective.',                  date: today, status: 'approved', treatment: 'Laser Treatment' },
]

const SEED_STAFF: StaffMember[] = [
  { id: 's1', name: 'Dr. Vaishali Gaikwad', role: 'doctor',       email: 'doctor@clinic.com',    phone: '9876543210', permissions: ['full_access'],                isActive: true, joinedAt: '2020-01-01' },
  { id: 's2', name: 'Sunita Pawar',         role: 'receptionist', email: 'sunita@clinic.com',    phone: '9812345678', permissions: ['queue_only', 'appointments'], isActive: true, joinedAt: '2021-06-15' },
  { id: 's3', name: 'Rohit Kamble',         role: 'assistant',    email: 'rohit@clinic.com',     phone: '9898989898', permissions: ['queue_only'],                 isActive: true, joinedAt: '2022-03-10' },
]

const SEED_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'appointment', title: 'New Appointment',     message: 'Sneha Rao booked for 2:30 PM',    timestamp: new Date().toISOString(),                    isRead: false },
  { id: 'n2', type: 'queue',       title: 'Queue Update',        message: 'Token 25 is now in consultation', timestamp: new Date(Date.now() - 300000).toISOString(), isRead: false },
  { id: 'n3', type: 'missed',      title: 'Missed Appointment',  message: 'No show recorded for 8:30 AM',    timestamp: new Date(Date.now() - 600000).toISOString(), isRead: true  },
]

// ── Chart helpers (static analytics, no DB needed) ──────────────────────────
function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    const label = d.toLocaleDateString('en-IN', { weekday: 'short' })
    const count = 18 + Math.floor(Math.random() * 28)
    return { label, appointments: count, revenue: count * 700 }
  })
}
function getMonthlyData() {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const cur = new Date().getMonth()
  return months.slice(0, cur + 1).map(m => ({
    label: m,
    appointments: 180 + Math.floor(Math.random() * 120),
    patients: 120 + Math.floor(Math.random() * 80),
  }))
}
function getTreatmentStats() {
  return [
    { name: 'Acne Treatment', value: 28 },
    { name: 'PRP Therapy',    value: 18 },
    { name: 'Laser',          value: 22 },
    { name: 'Chemical Peel',  value: 15 },
    { name: 'Botox/Fillers',  value: 10 },
    { name: 'Others',         value: 7  },
  ]
}

// ── Seed helper: write demo data to Firebase only if the node is empty ──────
async function seedIfEmpty(
  fbRef: ReturnType<typeof ref>,
  items: Record<string, unknown>[],
) {
  // We check via a one-time read then seed
  const { get } = await import('firebase/database')
  const snap = await get(fbRef)
  if (snap.exists()) return
  const batch: Record<string, unknown> = {}
  items.forEach(item => {
    batch[(item as { id: string }).id] = item
  })
  await set(fbRef, batch)
}

// ── Hook ──────────────────────────────────────────────────────────────────
export function useAdminStore() {
  // ── Firebase-backed state ──────────────────────────────────────────────
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [patients, setPatients]         = useState<Patient[]>([])
  const [fbReady, setFbReady]           = useState(false)

  // ── localStorage-backed state ──────────────────────────────────────────
  const init = <T>(key: string, seed: T) => {
    const stored = lsLoad<T | null>(key, null)
    if (!stored) { lsSave(key, seed); return seed }
    return stored
  }

  const [treatments,    setTreatments]   = useState<Treatment[]>    (() => init('admin-treatments',    SEED_TREATMENTS))
  const [settings,      setSettings]     = useState<ClinicSettings>  (() => init('admin-settings',      SEED_SETTINGS))
  const [reviews,       setReviews]      = useState<Review[]>        (() => init('admin-reviews',        SEED_REVIEWS))
  const [staff,         setStaff]        = useState<StaffMember[]>   (() => init('admin-staff',          SEED_STAFF))
  const [notifications, setNotifs]       = useState<Notification[]>  (() => init('admin-notifications', SEED_NOTIFICATIONS))
  const [blockedDates,  setBlocked]      = useState<BlockedDate[]>   (() => lsLoad('admin-blocked-dates', []))
  const [schedule,      setSchedule]     = useState<DoctorSchedule[]>(() => lsLoad('admin-schedule', [
    { dayOfWeek: 1, isWorking: true,  startTime: '09:00', endTime: '17:00', slots: [] },
    { dayOfWeek: 2, isWorking: true,  startTime: '09:00', endTime: '17:00', slots: [] },
    { dayOfWeek: 3, isWorking: true,  startTime: '09:00', endTime: '17:00', slots: [] },
    { dayOfWeek: 4, isWorking: true,  startTime: '09:00', endTime: '17:00', slots: [] },
    { dayOfWeek: 5, isWorking: true,  startTime: '09:00', endTime: '17:00', slots: [] },
    { dayOfWeek: 6, isWorking: true,  startTime: '09:00', endTime: '13:00', slots: [] },
    { dayOfWeek: 0, isWorking: false, startTime: '',      endTime: '',       slots: [] },
  ]))

  // ── Firebase subscriptions ────────────────────────────────────────────
  useEffect(() => {
    // Seed demo data to Firebase on first run
    const SEED_APPOINTMENTS: Appointment[] = [
      { id: 'a1',  tokenNumber: 23, patientName: 'Priya Sharma', phone: '9876543210', date: today, timeSlot: '9:00 AM',  status: 'completed',       bookedAt: today + 'T08:00:00', treatment: 'Acne Treatment',  consultationType: 'clinic' },
      { id: 'a2',  tokenNumber: 24, patientName: 'Rahul Verma',  phone: '9812345678', date: today, timeSlot: '9:30 AM',  status: 'completed',       bookedAt: today + 'T08:05:00', treatment: 'PRP Therapy',     consultationType: 'clinic' },
      { id: 'a3',  tokenNumber: 25, patientName: 'Ananya Patel', phone: '9898989898', date: today, timeSlot: '10:00 AM', status: 'in_consultation', bookedAt: today + 'T08:10:00', treatment: 'Skin Brightening',consultationType: 'clinic' },
      { id: 'a4',  tokenNumber: 26, patientName: 'Suresh Kumar', phone: '9765432109', date: today, timeSlot: '10:30 AM', status: 'called',          bookedAt: today + 'T08:15:00', treatment: 'Laser Treatment', consultationType: 'clinic' },
      { id: 'a5',  tokenNumber: 27, patientName: 'Meena Joshi',  phone: '9654321098', date: today, timeSlot: '11:00 AM', status: 'waiting',         bookedAt: today + 'T08:20:00', treatment: 'Anti-Aging',      consultationType: 'clinic' },
      { id: 'a6',  tokenNumber: 28, patientName: 'Vikram Singh', phone: '9543210987', date: today, timeSlot: '11:30 AM', status: 'waiting',         bookedAt: today + 'T08:25:00', treatment: 'Hair Treatment',  consultationType: 'clinic' },
      { id: 'a7',  tokenNumber: 29, patientName: 'Kavita Desai', phone: '9432109876', date: today, timeSlot: '12:00 PM', status: 'waiting',         bookedAt: today + 'T08:30:00', treatment: 'Chemical Peel',   consultationType: 'video'  },
      { id: 'a8',  tokenNumber: 30, patientName: 'Amit Tiwari',  phone: '9321098765', date: today, timeSlot: '2:00 PM',  status: 'waiting',         bookedAt: today + 'T08:35:00', treatment: 'Wart Removal',    consultationType: 'clinic' },
    ]
    const SEED_PATIENTS: Patient[] = [
      { id: 'p1', name: 'Priya Sharma', phone: '9876543210', age: 28, gender: 'female', email: 'priya@email.com',  treatmentHistory: [{ id: 't1', treatmentName: 'Acne Treatment', date: today, notes: 'Session 1', doctor: 'Dr. Vaishali' }], createdAt: today, lastVisit: today },
      { id: 'p2', name: 'Rahul Verma',  phone: '9812345678', age: 34, gender: 'male',   email: 'rahul@email.com',  treatmentHistory: [{ id: 't2', treatmentName: 'PRP Therapy',    date: today, notes: 'First visit', doctor: 'Dr. Vaishali' }], createdAt: today, lastVisit: today },
      { id: 'p3', name: 'Ananya Patel', phone: '9898989898', age: 22, gender: 'female', email: 'ananya@email.com', treatmentHistory: [], createdAt: today },
      { id: 'p4', name: 'Suresh Kumar', phone: '9765432109', age: 45, gender: 'male',   email: 'suresh@email.com', treatmentHistory: [], createdAt: today },
      { id: 'p5', name: 'Meena Joshi',  phone: '9654321098', age: 38, gender: 'female', treatmentHistory: [], createdAt: today },
    ]

    seedIfEmpty(fbApptRef(), SEED_APPOINTMENTS as unknown as Record<string, unknown>[])
    seedIfEmpty(fbPatRef(),  SEED_PATIENTS    as unknown as Record<string, unknown>[])

    // Subscribe to appointments
    const unsubAppt = onValue(
      fbApptRef(),
      snap => {
        const val = snap.val()
        const list: Appointment[] = val
          ? (Object.values(val) as Appointment[])
          : []
        setAppointments(list)
        setFbReady(true)
      },
      err => {
        console.warn('[AdminStore] appointments FB error:', err.message)
        setFbReady(true)
      }
    )

    // Subscribe to patients
    const unsubPat = onValue(
      fbPatRef(),
      snap => {
        const val = snap.val()
        const list: Patient[] = val
          ? (Object.values(val) as Patient[])
          : []
        setPatients(list)
      },
      err => console.warn('[AdminStore] patients FB error:', err.message)
    )

    return () => {
      unsubAppt()
      unsubPat()
    }
  }, [])

  // ── Appointment actions (Firebase) ────────────────────────────────────
  const addAppointment = useCallback(async (
    a: Omit<Appointment, 'id' | 'bookedAt' | 'tokenNumber'>
  ) => {
    const existingTokens = appointments.map(x => x.tokenNumber)
    const token = existingTokens.length ? Math.max(...existingTokens) + 1 : 1
    const id = uid()
    const na: Appointment = {
      ...a, id, bookedAt: new Date().toISOString(), tokenNumber: token,
    }
    await set(fbApptById(id), na)
  }, [appointments])

  const updateAppointmentStatus = useCallback(async (
    id: string, status: AppointmentStatus
  ) => {
    await update(fbApptById(id), { status })
  }, [])

  const deleteAppointment = useCallback(async (id: string) => {
    await remove(fbApptById(id))
  }, [])

  // ── Patient actions (Firebase) ────────────────────────────────────────
  const addPatient = useCallback(async (
    p: Omit<Patient, 'id' | 'createdAt' | 'treatmentHistory'>
  ) => {
    const id = uid()
    const np: Patient = { ...p, id, createdAt: today, treatmentHistory: [] }
    await set(fbPatById(id), np)
    return np
  }, [])

  const updatePatient = useCallback(async (id: string, updates: Partial<Patient>) => {
    await update(fbPatById(id), updates)
  }, [])

  const deletePatient = useCallback(async (id: string) => {
    await remove(fbPatById(id))
  }, [])

  // ── Treatment actions (localStorage) ─────────────────────────────────
  const addTreatment = useCallback((t: Omit<Treatment, 'id' | 'createdAt'>) => {
    const nt: Treatment = { ...t, id: uid(), createdAt: today }
    setTreatments(prev => { const n = [...prev, nt]; lsSave('admin-treatments', n); return n })
  }, [])
  const updateTreatment = useCallback((id: string, updates: Partial<Treatment>) => {
    setTreatments(prev => { const n = prev.map(t => t.id === id ? { ...t, ...updates } : t); lsSave('admin-treatments', n); return n })
  }, [])
  const deleteTreatment = useCallback((id: string) => {
    setTreatments(prev => { const n = prev.filter(t => t.id !== id); lsSave('admin-treatments', n); return n })
  }, [])

  // ── Settings actions (localStorage) ──────────────────────────────────
  const updateSettings = useCallback((updates: Partial<ClinicSettings>) => {
    setSettings(prev => { const n = { ...prev, ...updates }; lsSave('admin-settings', n); return n })
  }, [])

  // ── Review actions (localStorage) ─────────────────────────────────────
  const updateReview = useCallback((id: string, updates: Partial<Review>) => {
    setReviews(prev => { const n = prev.map(r => r.id === id ? { ...r, ...updates } : r); lsSave('admin-reviews', n); return n })
  }, [])
  const deleteReview = useCallback((id: string) => {
    setReviews(prev => { const n = prev.filter(r => r.id !== id); lsSave('admin-reviews', n); return n })
  }, [])

  // ── Staff actions (localStorage) ──────────────────────────────────────
  const addStaff = useCallback((s: Omit<StaffMember, 'id' | 'joinedAt'>) => {
    const ns: StaffMember = { ...s, id: uid(), joinedAt: today }
    setStaff(prev => { const n = [...prev, ns]; lsSave('admin-staff', n); return n })
  }, [])
  const updateStaff = useCallback((id: string, updates: Partial<StaffMember>) => {
    setStaff(prev => { const n = prev.map(s => s.id === id ? { ...s, ...updates } : s); lsSave('admin-staff', n); return n })
  }, [])
  const deleteStaff = useCallback((id: string) => {
    setStaff(prev => { const n = prev.filter(s => s.id !== id); lsSave('admin-staff', n); return n })
  }, [])

  // ── Notification actions (localStorage) ───────────────────────────────
  const markAllRead = useCallback(() => {
    setNotifs(prev => { const n = prev.map(x => ({ ...x, isRead: true })); lsSave('admin-notifications', n); return n })
  }, [])
  const markRead = useCallback((id: string) => {
    setNotifs(prev => { const n = prev.map(x => x.id === id ? { ...x, isRead: true } : x); lsSave('admin-notifications', n); return n })
  }, [])
  const addNotification = useCallback((notif: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => {
    const nn: Notification = { ...notif, id: uid(), timestamp: new Date().toISOString(), isRead: false }
    setNotifs(prev => { const n = [nn, ...prev]; lsSave('admin-notifications', n); return n })
  }, [])

  // ── Schedule actions (localStorage) ───────────────────────────────────
  const updateSchedule = useCallback((updated: DoctorSchedule[]) => {
    setSchedule(updated); lsSave('admin-schedule', updated)
  }, [])
  const addBlockedDate = useCallback((date: string, reason: string) => {
    setBlocked(prev => { const n = [...prev, { id: uid(), date, reason }]; lsSave('admin-blocked-dates', n); return n })
  }, [])
  const removeBlockedDate = useCallback((id: string) => {
    setBlocked(prev => { const n = prev.filter(b => b.id !== id); lsSave('admin-blocked-dates', n); return n })
  }, [])

  // ── Derived analytics ─────────────────────────────────────────────────
  const todayAppointments = appointments.filter(a => a.date === today)
  const completed  = todayAppointments.filter(a => a.status === 'completed').length
  const waiting    = todayAppointments.filter(a => a.status === 'waiting' || a.status === 'called').length
  const inConsult  = todayAppointments.filter(a => a.status === 'in_consultation').length
  const videoToday = todayAppointments.filter(a => a.consultationType === 'video').length
  const revenueToday = completed * settings.consultationFee + videoToday * settings.videoConsultationFee
  const unreadCount  = notifications.filter(n => !n.isRead).length

  return {
    // State
    patients, appointments, treatments, settings,
    reviews, staff, notifications, blockedDates, schedule,
    fbReady,
    // Computed
    todayAppointments, completed, waiting, inConsult, videoToday,
    revenueToday, unreadCount,
    // Firebase actions
    addAppointment, updateAppointmentStatus, deleteAppointment,
    addPatient, updatePatient, deletePatient,
    // localStorage actions
    addTreatment, updateTreatment, deleteTreatment,
    updateSettings,
    updateReview, deleteReview,
    addStaff, updateStaff, deleteStaff,
    markAllRead, markRead, addNotification,
    updateSchedule, addBlockedDate, removeBlockedDate,
    // Chart data
    chartWeekly:     getLast7Days(),
    chartMonthly:    getMonthlyData(),
    chartTreatments: getTreatmentStats(),
  }
}

// ── Context ────────────────────────────────────────────────────────────────
type AdminStoreType = ReturnType<typeof useAdminStore>
export const AdminStoreContext = createContext<AdminStoreType | null>(null)
export const useAdmin = () => {
  const ctx = useContext(AdminStoreContext)
  if (!ctx) throw new Error('useAdmin must be inside AdminStoreContext.Provider')
  return ctx
}
