/**
 * useAdminAuth — role-based auth.
 * Two roles:
 *   doctor       — full dashboard: overview, analytics, appointments, patients, queue, treatments, settings
 *   receptionist — limited: queue control + appointments + patient details only
 */
import { useState, useCallback, createContext, useContext } from 'react'
import type { AdminUser, AdminRole } from './types'

const AUTH_KEY = 'admin-session'

const USERS: (AdminUser & { password: string })[] = [
  {
    id: 'u1',
    name: 'Dr. Vaishali Gaikwad',
    email: 'doctor@clinic.com',
    password: 'doctor123',
    role: 'doctor' as AdminRole,
    // Doctor sees everything except staff management
    permissions: ['appointments', 'patients', 'analytics', 'queue_only', 'treatments', 'settings'],
    createdAt: '2020-01-01',
    isActive: true,
  },
  {
    id: 'u2',
    name: 'Sunita Pawar',
    email: 'reception@clinic.com',
    password: 'recep123',
    role: 'receptionist' as AdminRole,
    // Receptionist: queue + appointments + patients only
    permissions: ['queue_only', 'appointments', 'patients'],
    createdAt: '2021-06-15',
    isActive: true,
  },
]

function loadSession(): AdminUser | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

export function useAdminAuth() {
  const [user, setUser]     = useState<AdminUser | null>(loadSession)
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (email: string, password: string, remember: boolean) => {
    setLoading(true)
    setError('')
    await new Promise(r => setTimeout(r, 700))

    const found = USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (!found) {
      setError('Invalid email or password')
      setLoading(false)
      return false
    }

    const { password: _pw, ...sessionUser } = found
    setUser(sessionUser)
    if (remember) localStorage.setItem(AUTH_KEY, JSON.stringify(sessionUser))
    setLoading(false)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(AUTH_KEY)
  }, [])

  const hasPermission = useCallback((permission: string) => {
    if (!user) return false
    return user.permissions.includes(permission as never)
  }, [user])

  return { user, error, loading, login, logout, hasPermission }
}

export type AdminAuthType = ReturnType<typeof useAdminAuth>
export const AdminAuthContext = createContext<AdminAuthType | null>(null)
export const useAuth = () => {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAuth must be inside AdminAuthContext.Provider')
  return ctx
}
