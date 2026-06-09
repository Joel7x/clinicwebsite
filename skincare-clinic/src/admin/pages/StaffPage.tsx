import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, X, Shield, ToggleLeft, ToggleRight } from 'lucide-react'
import { useAdmin } from '../useAdminStore'
import type { StaffMember, AdminRole, Permission } from '../types'

const ROLE_COLORS: Record<AdminRole, string> = {
  super_admin: '#8b5cf6', doctor: '#1a5276', receptionist: '#b76e79', assistant: '#22c55e',
}
const ROLE_LABELS: Record<AdminRole, string> = {
  super_admin: 'Super Admin', doctor: 'Doctor', receptionist: 'Receptionist', assistant: 'Assistant',
}

const ALL_PERMISSIONS: Permission[] = ['full_access','queue_only','appointments','patients','analytics','settings','staff','treatments']

export default function StaffPage() {
  const { staff, addStaff, updateStaff, deleteStaff } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<StaffMember | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Staff Management</h2>
          <p className="text-xs text-gray-400">{staff.length} team members · {staff.filter(s => s.isActive).length} active</p>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowForm(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)', boxShadow: '0 4px 15px rgba(183,110,121,0.3)' }}>
          <Plus className="w-4 h-4" /> Add Staff
        </motion.button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {staff.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.06 }}
              className={`rounded-2xl bg-white dark:bg-gray-900 p-4 hover:shadow-lg transition-all ${!s.isActive ? 'opacity-60' : ''}`}
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-base flex-shrink-0"
                    style={{ background: ROLE_COLORS[s.role] }}>
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{s.name}</p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: `${ROLE_COLORS[s.role]}15`, color: ROLE_COLORS[s.role] }}>
                      {ROLE_LABELS[s.role]}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateStaff(s.id, { isActive: !s.isActive })}
                    className="text-gray-400 hover:text-blue-500 transition-colors">
                    {s.isActive ? <ToggleRight className="w-5 h-5 text-green-500" /> : <ToggleLeft className="w-5 h-5" />}
                  </button>
                  <button onClick={() => setEditing(s)}
                    className="p-1.5 rounded-lg hover:bg-yellow-50 text-gray-400 hover:text-yellow-500 transition-all">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setConfirmDelete(s.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1 text-xs text-gray-500 mb-3">
                <p>📧 {s.email}</p>
                <p>📞 {s.phone}</p>
                <p>📅 Joined: {s.joinedAt}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-1.5 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Permissions
                </p>
                <div className="flex flex-wrap gap-1">
                  {s.permissions.map(p => (
                    <span key={p} className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
                      style={{ background: 'rgba(183,110,121,0.08)', color: '#8b4a52', border: '1px solid rgba(183,110,121,0.15)' }}>
                      {p.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add/Edit form */}
      <AnimatePresence>
        {(showForm || editing) && (
          <StaffForm
            initial={editing ?? undefined}
            onSave={data => {
              if (editing) { updateStaff(editing.id, data); setEditing(null) }
              else { addStaff(data); setShowForm(false) }
            }}
            onClose={() => { setShowForm(false); setEditing(null) }}
          />
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Remove Staff Member?</h3>
              <p className="text-sm text-gray-400 mb-5">This will revoke all access immediately.</p>
              <div className="flex gap-2">
                <button onClick={() => setConfirmDelete(null)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600">Cancel</button>
                <button onClick={() => { deleteStaff(confirmDelete); setConfirmDelete(null) }}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold">Remove</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function StaffForm({ initial, onSave, onClose }: {
  initial?: StaffMember
  onSave: (data: Omit<StaffMember, 'id' | 'joinedAt'>) => void
  onClose: () => void
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    email: initial?.email ?? '',
    phone: initial?.phone ?? '',
    role: initial?.role ?? 'receptionist' as AdminRole,
    permissions: initial?.permissions ?? ['queue_only'] as Permission[],
    isActive: initial?.isActive ?? true,
  })
  const inputCls = 'w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-white outline-none focus:border-rose-400 transition-all'

  const togglePermission = (p: Permission) => {
    setForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(p)
        ? prev.permissions.filter(x => x !== p)
        : [...prev.permissions, p],
    }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-900 dark:text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
            {initial ? 'Edit Staff' : 'Add Staff Member'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Full Name *</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Staff name" className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Email *</label>
              <input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="email@clinic.com" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Phone</label>
              <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="Mobile number" className={inputCls} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Role</label>
            <select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value as AdminRole }))} className={inputCls}>
              <option value="super_admin">Super Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="assistant">Assistant</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-2 flex items-center gap-1">
              <Shield className="w-3 h-3" /> Permissions
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {ALL_PERMISSIONS.map(p => (
                <label key={p} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.permissions.includes(p)}
                    onChange={() => togglePermission(p)} className="w-3.5 h-3.5 rounded accent-rose-500" />
                  <span className="text-xs text-gray-600 dark:text-gray-400">{p.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400">Cancel</button>
          <button onClick={() => { if (form.name && form.email) { onSave(form); onClose() } }}
            className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
            {initial ? 'Update' : 'Add Staff'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
