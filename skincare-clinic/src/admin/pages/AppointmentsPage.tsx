import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Filter, Download, Plus, Eye, Phone, CheckCircle2,
  X, Trash2, MoreHorizontal, CalendarDays, Clock,
} from 'lucide-react'
import { useAdmin } from '../useAdminStore'
import type { Appointment, AppointmentStatus } from '../types'

const STATUS_STYLE: Record<AppointmentStatus, { bg: string; color: string; label: string }> = {
  waiting:         { bg: '#fef3c7', color: '#92400e', label: 'Waiting' },
  called:          { bg: '#dbeafe', color: '#1e40af', label: 'Called' },
  in_consultation: { bg: '#ede9fe', color: '#5b21b6', label: 'In Consult' },
  completed:       { bg: '#dcfce7', color: '#166534', label: 'Completed' },
  cancelled:       { bg: '#fee2e2', color: '#991b1b', label: 'Cancelled' },
  no_show:         { bg: '#f3f4f6', color: '#6b7280', label: 'No Show' },
}

export default function AppointmentsPage() {
  const { appointments, updateAppointmentStatus, deleteAppointment } = useAdmin()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'all'>('all')
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'token' | 'time' | 'name'>('token')

  const filtered = useMemo(() => {
    let list = [...appointments]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(a =>
        a.patientName.toLowerCase().includes(q) ||
        a.phone.includes(q) ||
        String(a.tokenNumber).includes(q)
      )
    }
    if (statusFilter !== 'all') list = list.filter(a => a.status === statusFilter)
    list.sort((a, b) => {
      if (sortBy === 'token') return a.tokenNumber - b.tokenNumber
      if (sortBy === 'name')  return a.patientName.localeCompare(b.patientName)
      return a.timeSlot.localeCompare(b.timeSlot)
    })
    return list
  }, [appointments, search, statusFilter, sortBy])

  const exportCSV = () => {
    const headers = 'Token,Name,Phone,Time,Status,Treatment,Booked At'
    const rows = filtered.map(a =>
      `${a.tokenNumber},"${a.patientName}",${a.phone},${a.timeSlot},${a.status},"${a.treatment ?? ''}","${a.bookedAt}"`
    )
    const blob = new Blob([[headers, ...rows].join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const el = document.createElement('a')
    el.href = url; el.download = `appointments-${new Date().toISOString().split('T')[0]}.csv`; el.click()
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Appointment Management</h2>
          <p className="text-xs text-gray-400">{appointments.length} total · {filtered.length} shown</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
          >
            <Download className="w-4 h-4" />
            Export
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
          >
            <Plus className="w-4 h-4" />
            Add
          </motion.button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl bg-white dark:bg-gray-900 p-4"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, phone, or token..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:border-rose-300 text-gray-800 dark:text-white transition-all"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
            {(['all', 'waiting', 'called', 'in_consultation', 'completed', 'cancelled', 'no_show'] as const).map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                style={statusFilter === s
                  ? s === 'all' ? { background: '#374151', color: 'white' } : { background: STATUS_STYLE[s as AppointmentStatus].bg, color: STATUS_STYLE[s as AppointmentStatus].color }
                  : { background: '#f9fafb', color: '#6b7280' }
                }
              >
                {s === 'all' ? 'All' : STATUS_STYLE[s as AppointmentStatus].label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-600 dark:text-gray-400 outline-none"
          >
            <option value="token">Sort: Token #</option>
            <option value="time">Sort: Time</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white dark:bg-gray-900 overflow-hidden"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
              <tr>
                {['Token', 'Patient', 'Phone', 'Appointment', 'Status', 'Booking Time', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              <AnimatePresence>
                {filtered.map((appt, i) => {
                  const s = STATUS_STYLE[appt.status]
                  return (
                    <motion.tr
                      key={appt.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <span className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 text-sm font-black flex items-center justify-center">
                          {appt.tokenNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-semibold text-gray-800 dark:text-white leading-none">{appt.patientName}</p>
                        {appt.treatment && <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[140px]">{appt.treatment}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-500 dark:text-gray-400">{appt.phone}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />{appt.timeSlot}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                          <CalendarDays className="w-3 h-3" />{appt.date}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap"
                          style={{ background: s.bg, color: s.color }}>
                          {s.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400">
                        {new Date(appt.bookedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelected(appt)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                            title="View Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={`tel:${appt.phone}`}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all"
                            title="Call Patient"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                          {appt.status !== 'completed' && (
                            <button
                              onClick={() => updateAppointmentStatus(appt.id, 'completed')}
                              className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all"
                              title="Mark Completed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {appt.status !== 'cancelled' && (
                            <button
                              onClick={() => updateAppointmentStatus(appt.id, 'cancelled')}
                              className="p-1.5 rounded-lg text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all"
                              title="Cancel"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() => setConfirmDelete(appt.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <div className="relative group">
                            <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                              <MoreHorizontal className="w-3.5 h-3.5" />
                            </button>
                            <div className="absolute right-0 top-full mt-1 w-36 rounded-xl shadow-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hidden group-hover:block z-10">
                              {(['waiting','called','in_consultation','no_show'] as AppointmentStatus[]).map(st => (
                                <button
                                  key={st}
                                  onClick={() => updateAppointmentStatus(appt.id, st)}
                                  className="w-full text-left px-3 py-2 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                  → {STATUS_STYLE[st].label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-gray-400 text-sm">
              No appointments found matching your filters.
            </div>
          )}
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Appointment Details
                </h3>
                <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {[
                  ['Token', `#${selected.tokenNumber}`],
                  ['Patient', selected.patientName],
                  ['Phone', selected.phone],
                  ['Date', selected.date],
                  ['Time Slot', selected.timeSlot],
                  ['Treatment', selected.treatment ?? '—'],
                  ['Type', selected.consultationType === 'video' ? '📹 Video' : '🏥 Clinic'],
                  ['Status', STATUS_STYLE[selected.status].label],
                  ['Booked At', new Date(selected.bookedAt).toLocaleString('en-IN')],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{label}</span>
                    <span className="text-sm font-medium text-gray-800 dark:text-white text-right max-w-[200px]">{value}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-5">
                <a
                  href={`https://wa.me/91${selected.phone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold text-center"
                  style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
                >
                  WhatsApp
                </a>
                <button
                  onClick={() => { updateAppointmentStatus(selected.id, 'completed'); setSelected(null) }}
                  className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold"
                  style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}
                >
                  Mark Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
          >
            <motion.div
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Delete Appointment?</h3>
              <p className="text-sm text-gray-400 mb-5">This action cannot be undone.</p>
              <div className="flex gap-2">
                <button onClick={() => setConfirmDelete(null)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 dark:text-gray-400 text-sm font-semibold hover:bg-gray-50 transition-all">
                  Cancel
                </button>
                <button
                  onClick={() => { deleteAppointment(confirmDelete); setConfirmDelete(null) }}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
