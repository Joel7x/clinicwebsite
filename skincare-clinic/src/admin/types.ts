// ─────────────────────────────────────────────────────────────────────────────
// Admin Dashboard — shared types
// ─────────────────────────────────────────────────────────────────────────────

export type AdminRole = 'super_admin' | 'doctor' | 'receptionist' | 'assistant'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: AdminRole
  avatar?: string
  permissions: Permission[]
  createdAt: string
  isActive: boolean
}

export type Permission =
  | 'full_access'
  | 'queue_only'
  | 'appointments'
  | 'patients'
  | 'analytics'
  | 'settings'
  | 'staff'
  | 'treatments'

export interface Patient {
  id: string
  name: string
  phone: string
  age: number
  gender: 'male' | 'female' | 'other'
  email?: string
  address?: string
  notes?: string
  treatmentHistory: TreatmentRecord[]
  createdAt: string
  lastVisit?: string
}

export interface TreatmentRecord {
  id: string
  treatmentName: string
  date: string
  notes?: string
  doctor: string
}

export type AppointmentStatus =
  | 'waiting'
  | 'called'
  | 'in_consultation'
  | 'completed'
  | 'cancelled'
  | 'no_show'

export interface Appointment {
  id: string
  tokenNumber: number
  patientName: string
  phone: string
  date: string
  timeSlot: string
  status: AppointmentStatus
  bookedAt: string
  treatment?: string
  consultationType?: 'clinic' | 'video'
  notes?: string
  patientId?: string
}

export interface Treatment {
  id: string
  name: string
  description: string
  price: number
  duration: number   // minutes
  category: string
  isActive: boolean
  imageUrl?: string
  createdAt: string
}

export interface TimeSlot {
  id: string
  time: string
  isAvailable: boolean
  maxPatients: number
}

export interface DoctorSchedule {
  dayOfWeek: number    // 0=Sun … 6=Sat
  isWorking: boolean
  startTime: string
  endTime: string
  slots: TimeSlot[]
}

export interface BlockedDate {
  id: string
  date: string
  reason: string
}

export interface ClinicSettings {
  clinicName: string
  address: string
  phone: string
  email: string
  doctorName: string
  doctorQualification: string
  doctorExperience: string
  instagram?: string
  facebook?: string
  whatsapp?: string
  maxDailyPatients: number
  consultationFee: number
  videoConsultationFee: number
  logo?: string
}

export interface Review {
  id: string
  patientName: string
  rating: number
  message: string
  date: string
  status: 'pending' | 'approved' | 'rejected' | 'featured'
  treatment?: string
}

export interface Notification {
  id: string
  type: 'appointment' | 'queue' | 'system' | 'missed'
  title: string
  message: string
  timestamp: string
  isRead: boolean
}

export interface StaffMember {
  id: string
  name: string
  role: AdminRole
  email: string
  phone: string
  permissions: Permission[]
  isActive: boolean
  joinedAt: string
}
