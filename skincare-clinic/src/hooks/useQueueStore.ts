/**
 * useQueueStore — Firebase Realtime Database backed queue.
 *
 * DB structure:
 *   queue/
 *     meta/
 *       date           string   YYYY-MM-DD
 *       nextToken      number   1-100
 *       currentServing number   0 = none
 *     appointments/
 *       <id>/          QueueAppointment
 *
 * All writes go to Firebase → onValue listener pushes state to every
 * connected client (patients, TV screen, admin) in real-time.
 * localStorage is kept as an offline fallback so the UI never breaks.
 */
import { useState, useEffect, useCallback, useRef } from 'react'
import {
  ref, onValue, set, update, remove,
  runTransaction, type DatabaseReference,
} from 'firebase/database'
import { db } from '../lib/firebase'

// ── Types ─────────────────────────────────────────────────────────────────
export interface QueueAppointment {
  id: string
  tokenNumber: number
  fullName: string
  phone: string
  date: string
  timeSlot: string
  bookedAt: string
  status: 'waiting' | 'serving' | 'completed' | 'skipped'
}

export interface QueueState {
  date: string
  nextToken: number
  currentServing: number
  appointments: QueueAppointment[]
}

// ── Helpers ───────────────────────────────────────────────────────────────
function todayStr() {
  return new Date().toISOString().split('T')[0]
}

function freshMeta() {
  return { date: todayStr(), nextToken: 1, currentServing: 0 }
}

function freshState(): QueueState {
  return { ...freshMeta(), appointments: [] }
}

// localStorage fallback key
const LS_KEY = 'clinic-queue-state'

function lsLoad(): QueueState {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return freshState()
    const parsed: QueueState = JSON.parse(raw)
    if (parsed.date !== todayStr()) return freshState()
    return parsed
  } catch { return freshState() }
}

function lsSave(s: QueueState) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(s)) } catch { /* ignore */ }
}

// ── DB paths ─────────────────────────────────────────────────────────────
const queueRef         = () => ref(db, 'queue')
const metaRef          = () => ref(db, 'queue/meta')
const appointmentRef   = (id: string) => ref(db, `queue/appointments/${id}`)
const nextTokenRef     = () => ref(db, 'queue/meta/nextToken')

// ── Hook ──────────────────────────────────────────────────────────────────
export function useQueueStore() {
  const [state, setState] = useState<QueueState>(lsLoad)
  const [connected, setConnected] = useState(false)
  const listenerRef = useRef<DatabaseReference | null>(null)

  // ── Subscribe to Firebase ──────────────────────────────────────────────
  useEffect(() => {
    const qRef = queueRef()
    listenerRef.current = qRef

    const unsub = onValue(
      qRef,
      (snapshot) => {
        setConnected(true)
        const raw = snapshot.val()

        if (!raw) {
          // Nothing in DB yet — seed fresh state
          const meta = freshMeta()
          set(metaRef(), meta)
          setState(freshState())
          return
        }

        const meta = raw.meta ?? freshMeta()
        const apptMap: Record<string, QueueAppointment> = raw.appointments ?? {}
        const appointments = Object.values(apptMap) as QueueAppointment[]

        // Auto-reset if date changed
        if (meta.date !== todayStr()) {
          const fresh = freshMeta()
          set(queueRef(), { meta: fresh, appointments: {} })
          const s = freshState()
          setState(s)
          lsSave(s)
          return
        }

        const next: QueueState = {
          date: meta.date,
          nextToken: meta.nextToken ?? 1,
          currentServing: meta.currentServing ?? 0,
          appointments,
        }
        setState(next)
        lsSave(next)
      },
      (error) => {
        // Firebase unreachable — fall back to localStorage
        console.warn('[Queue] Firebase error, using localStorage fallback:', error.message)
        setConnected(false)
        setState(lsLoad())
      }
    )

    return () => {
      unsub()
    }
  }, [])

  // ── Book appointment ──────────────────────────────────────────────────
  const bookAppointment = useCallback(async (
    fullName: string,
    phone: string,
    date: string,
    timeSlot: string,
  ): Promise<QueueAppointment> => {
    let assignedToken = 1

    // Use a transaction to safely increment nextToken (no duplicates)
    await runTransaction(nextTokenRef(), (current) => {
      const cur = typeof current === 'number' ? current : 1
      assignedToken = cur > 100 ? 1 : cur
      return assignedToken + 1
    })

    const id = Math.random().toString(36).slice(2) + Date.now()
    const appt: QueueAppointment = {
      id,
      tokenNumber: assignedToken,
      fullName,
      phone,
      date,
      timeSlot,
      bookedAt: new Date().toISOString(),
      status: 'waiting',
    }

    await set(appointmentRef(id), appt)

    // Ensure meta.date is today
    await update(metaRef(), { date: todayStr() })

    return appt
  }, [])

  // ── Call next ─────────────────────────────────────────────────────────
  const callNext = useCallback(async () => {
    const waiting = state.appointments
      .filter(a => a.status === 'waiting')
      .sort((a, b) => a.tokenNumber - b.tokenNumber)
    if (!waiting.length) return

    const next = waiting[0]
    await Promise.all([
      update(metaRef(), { currentServing: next.tokenNumber }),
      update(appointmentRef(next.id), { status: 'serving' }),
    ])
  }, [state.appointments])

  // ── Mark completed ────────────────────────────────────────────────────
  const markCompleted = useCallback(async () => {
    const serving = state.appointments.find(a => a.status === 'serving')
    if (!serving) return

    const waiting = state.appointments
      .filter(a => a.status === 'waiting')
      .sort((a, b) => a.tokenNumber - b.tokenNumber)
    const nextInLine = waiting[0]

    const writes: Promise<void>[] = [
      update(appointmentRef(serving.id), { status: 'completed' }),
    ]

    if (nextInLine) {
      writes.push(update(appointmentRef(nextInLine.id), { status: 'serving' }))
      writes.push(update(metaRef(), { currentServing: nextInLine.tokenNumber }))
    } else {
      writes.push(update(metaRef(), { currentServing: 0 }))
    }

    await Promise.all(writes)
  }, [state.appointments])

  // ── Skip current ──────────────────────────────────────────────────────
  const skipCurrent = useCallback(async () => {
    const serving = state.appointments.find(a => a.status === 'serving')
    if (!serving) return

    const waiting = state.appointments
      .filter(a => a.status === 'waiting')
      .sort((a, b) => a.tokenNumber - b.tokenNumber)
    const nextInLine = waiting[0]

    const writes: Promise<void>[] = [
      update(appointmentRef(serving.id), { status: 'skipped' }),
    ]

    if (nextInLine) {
      writes.push(update(appointmentRef(nextInLine.id), { status: 'serving' }))
      writes.push(update(metaRef(), { currentServing: nextInLine.tokenNumber }))
    } else {
      writes.push(update(metaRef(), { currentServing: 0 }))
    }

    await Promise.all(writes)
  }, [state.appointments])

  // ── Recall token ──────────────────────────────────────────────────────
  const recallToken = useCallback(async (tokenNumber: number) => {
    const target = state.appointments.find(a => a.tokenNumber === tokenNumber)
    if (!target) return

    const currentlyServing = state.appointments.find(a => a.status === 'serving')
    const writes: Promise<void>[] = [
      update(appointmentRef(target.id), { status: 'serving' }),
      update(metaRef(), { currentServing: tokenNumber }),
    ]

    if (currentlyServing && currentlyServing.id !== target.id) {
      writes.push(update(appointmentRef(currentlyServing.id), { status: 'waiting' }))
    }

    await Promise.all(writes)
  }, [state.appointments])

  // ── Reset queue ───────────────────────────────────────────────────────
  const resetQueue = useCallback(async () => {
    await set(queueRef(), {
      meta: freshMeta(),
      appointments: {},
    })
    const fresh = freshState()
    lsSave(fresh)
  }, [])

  // ── Update appointment status (used by admin store) ───────────────────
  const updateAppointmentStatus = useCallback(async (
    id: string,
    status: QueueAppointment['status'],
  ) => {
    const appt = state.appointments.find(a => a.id === id)
    if (!appt) return
    await update(appointmentRef(id), { status })
  }, [state.appointments])

  // ── Delete appointment ────────────────────────────────────────────────
  const deleteQueueAppointment = useCallback(async (id: string) => {
    await remove(appointmentRef(id))
  }, [])

  // ── Derived ──────────────────────────────────────────────────────────
  const waitingList = state.appointments
    .filter(a => a.status === 'waiting')
    .sort((a, b) => a.tokenNumber - b.tokenNumber)

  const completedList = state.appointments.filter(a => a.status === 'completed')
  const next5Tokens = waitingList.slice(0, 5)

  const getTokenInfo = useCallback((phone: string) => {
    const appt = state.appointments.find(
      a => a.phone === phone && (a.status === 'waiting' || a.status === 'serving')
    )
    if (!appt) return null
    const aheadCount = waitingList.filter(a => a.tokenNumber < appt.tokenNumber).length
    const estimatedWait = aheadCount * 15
    return { appt, aheadCount, estimatedWait }
  }, [state.appointments, waitingList])

  return {
    state,
    connected,
    waitingList,
    completedList,
    next5Tokens,
    bookAppointment,
    callNext,
    markCompleted,
    skipCurrent,
    recallToken,
    resetQueue,
    getTokenInfo,
    updateAppointmentStatus,
    deleteQueueAppointment,
  }
}
