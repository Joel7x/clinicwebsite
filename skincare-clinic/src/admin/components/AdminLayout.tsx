import { useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, CalendarDays, Users, Stethoscope, BarChart3,
  Settings, LogOut, Bell, Menu, X, Tv2,
  ChevronRight, Sparkles, Hash, Moon, Sun,
} from 'lucide-react'
import { useAuth } from '../useAdminAuth'
import { useAdmin } from '../useAdminStore'
import type { AdminRole } from '../types'

interface NavItem {
  path: string
  label: string
  icon: typeof LayoutDashboard
  roles: AdminRole[]   // which roles can see this item
  badge?: number
}

// Doctor  → everything except staff
// Receptionist → queue, appointments, patients only
const NAV_ITEMS: NavItem[] = [
  { path: '/admin',              label: 'Overview',      icon: LayoutDashboard, roles: ['doctor'] },
  { path: '/admin/queue',        label: 'Queue Control', icon: Hash,            roles: ['doctor', 'receptionist'] },
  { path: '/admin/appointments', label: 'Appointments',  icon: CalendarDays,    roles: ['doctor', 'receptionist'] },
  { path: '/admin/patients',     label: 'Patients',      icon: Users,           roles: ['doctor', 'receptionist'] },
  { path: '/admin/treatments',   label: 'Treatments',    icon: Stethoscope,     roles: ['doctor'] },
  { path: '/admin/analytics',    label: 'Analytics',     icon: BarChart3,       roles: ['doctor'] },
  { path: '/admin/settings',     label: 'Settings',      icon: Settings,        roles: ['doctor'] },
]

// Role colours + labels
const ROLE_META: Record<AdminRole, { label: string; color: string }> = {
  doctor:       { label: 'Doctor',       color: '#1a5276' },
  receptionist: { label: 'Receptionist', color: '#b76e79' },
  super_admin:  { label: 'Super Admin',  color: '#8b5cf6' },
  assistant:    { label: 'Assistant',    color: '#22c55e' },
}

interface Props {
  children: ReactNode
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}

export default function AdminLayout({ children, darkMode, setDarkMode }: Props) {
  const { user, logout } = useAuth()
  const { unreadCount } = useAdmin()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const location = useLocation()

  // Filter nav items to only those allowed for this user's role
  const visibleNav = NAV_ITEMS.filter(item =>
    user?.role && item.roles.includes(user.role)
  )

  // Receptionist default landing = queue, Doctor = overview
  const currentPage = [...visibleNav].find(n =>
    n.path === location.pathname
  )?.label ?? 'Dashboard'

  const roleMeta = user?.role ? ROLE_META[user.role] : null

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* ── Sidebar ─────────────────────────────────────── */}
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 35 }}
        className="fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col lg:translate-x-0"
        style={{
          background: darkMode
            ? 'linear-gradient(180deg, #0f172a 0%, #0d1b2a 100%)'
            : 'linear-gradient(180deg, #0d1b2a 0%, #1a3a5c 100%)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-400 to-rose-700 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">SkinCare Admin</p>
            <p className="text-white/40 text-xs mt-0.5">v2.0 · Dashboard</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden text-white/50 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {visibleNav.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/8'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`w-4.5 h-4.5 flex-shrink-0 transition-colors ${isActive ? 'text-rose-300' : ''}`} />
                  <span className="flex-1">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/40" />}
                  {item.badge && item.badge > 0 && (
                    <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Live TV screen link */}
          <a
            href="/admin/tv"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white/80 hover:bg-white/8 transition-all mt-2"
          >
            <Tv2 className="w-4.5 h-4.5 flex-shrink-0" />
            <span className="flex-1">Live TV Screen</span>
            <span className="text-xs text-white/30 bg-white/10 px-1.5 py-0.5 rounded-md">↗</span>
          </a>
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 flex-shrink-0"
              style={{ borderColor: roleMeta ? `${roleMeta.color}60` : '#b76e7960' }}>
              {user?.role === 'doctor' ? (
                <img
                  src="/Doc Image.jpg"
                  alt={user.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: roleMeta ? roleMeta.color : '#b76e79' }}>
                  {user?.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: roleMeta ? `${roleMeta.color}30` : '#b76e7930',
                  color: roleMeta ? roleMeta.color : '#b76e79',
                }}
              >
                {roleMeta?.label ?? user?.role}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-white/50 hover:text-red-400 hover:bg-red-400/10 text-sm font-medium transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </motion.aside>

      {/* ── Main content ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center gap-4 px-4 lg:px-6 py-3.5 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="font-bold text-gray-900 dark:text-white text-base">{currentPage}</h1>
            <p className="text-xs text-gray-400 hidden sm:block">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(v => !v)}
                className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-black">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -8 }}
                    className="absolute right-0 top-full mt-2 w-80 rounded-2xl shadow-xl overflow-hidden z-50"
                    style={{ background: 'white', border: '1px solid #f0f0f0' }}
                  >
                    <NotifPanel onClose={() => setNotifOpen(false)} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 flex-shrink-0"
              style={{ borderColor: roleMeta ? `${roleMeta.color}60` : '#b76e7960' }}>
              {user?.role === 'doctor' ? (
                <img
                  src="/Doc Image.jpg"
                  alt={user.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: roleMeta ? roleMeta.color : '#b76e79' }}>
                  {user?.name.charAt(0)}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

function NotifPanel({ onClose }: { onClose: () => void }) {
  const { notifications, markAllRead, markRead } = useAdmin()
  const TYPE_ICON: Record<string, string> = { appointment: '📅', queue: '🔔', system: '⚙️', missed: '⚠️' }

  return (
    <div>
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <p className="font-semibold text-gray-900 text-sm">Notifications</p>
        <div className="flex items-center gap-2">
          <button onClick={markAllRead} className="text-xs text-blue-500 hover:text-blue-600 font-medium">
            Mark all read
          </button>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
        {notifications.slice(0, 8).map(n => (
          <div
            key={n.id}
            onClick={() => markRead(n.id)}
            className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${!n.isRead ? 'bg-blue-50/50' : ''}`}
          >
            <span className="text-lg flex-shrink-0 mt-0.5">{TYPE_ICON[n.type] ?? '📌'}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 leading-tight">{n.title}</p>
              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(n.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            {!n.isRead && <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />}
          </div>
        ))}
        {notifications.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-gray-400">No notifications</div>
        )}
      </div>
    </div>
  )
}
