import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Eye, Edit2, Trash2, X, User, Phone, Calendar, FileText } from 'lucide-react'
import { useAdmin } from '../useAdminStore'
import type { Patient } from '../types'

export default function PatientsPage() {
  const { patients, addPatient, updatePatient, deletePatient } = useAdmin()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Patient | null>(null)
  const [editing, setEditing] = useState<Patient | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const filtered = patients.filter(p => {
    const q = search.toLowerCase()
    return p.name.toLowerCase().includes(q) || p.phone.includes(q) || p.email?.toLowerCase().includes(q)
  })

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Patient Database</h2>
          <p className="text-xs text-gray-400">{patients.length} total patients</p>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)', boxShadow: '0 4px 15px rgba(183,110,121,0.3)' }}>
          <Plus className="w-4 h-4" /> Add Patient
        </motion.button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, phone, or email..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm outline-none focus:border-rose-300 text-gray-800 dark:text-white transition-all"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
        />
      </div>

      {/* Patient cards grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-2xl bg-white dark:bg-gray-900 p-4 hover:shadow-lg transition-all cursor-pointer group"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: `hsl(${(p.name.charCodeAt(0) * 137) % 360}, 60%, 50%)` }}>
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.age}y · {p.gender}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setSelected(p)}
                    className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-500 transition-all">
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setEditing(p)}
                    className="p-1.5 rounded-lg hover:bg-yellow-50 dark:hover:bg-yellow-900/20 text-gray-400 hover:text-yellow-500 transition-all">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setConfirmDelete(p.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Phone className="w-3 h-3 flex-shrink-0" />
                  {p.phone}
                </div>
                {p.email && (
                  <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
                    <span className="text-[10px]">@</span>
                    {p.email}
                  </div>
                )}
                {p.lastVisit && (
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Calendar className="w-3 h-3 flex-shrink-0" />
                    Last visit: {p.lastVisit}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50 dark:border-gray-800">
                <span className="text-xs text-gray-400">
                  {p.treatmentHistory.length} treatment{p.treatmentHistory.length !== 1 ? 's' : ''}
                </span>
                <button onClick={() => setSelected(p)}
                  className="text-xs text-rose-500 font-semibold hover:text-rose-600 transition-colors">
                  View Profile →
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 text-sm">
            <User className="w-8 h-8 mx-auto mb-2 opacity-30" />
            No patients found
          </div>
        )}
      </div>

      {/* Patient detail modal */}
      <AnimatePresence>
        {selected && (
          <PatientModal patient={selected} onClose={() => setSelected(null)} onEdit={() => { setEditing(selected); setSelected(null) }} />
        )}
      </AnimatePresence>

      {/* Add/Edit form */}
      <AnimatePresence>
        {(showAdd || editing) && (
          <PatientForm
            initial={editing ?? undefined}
            onSave={(data) => {
              if (editing) { updatePatient(editing.id, data); setEditing(null) }
              else { addPatient(data); setShowAdd(false) }
            }}
            onClose={() => { setShowAdd(false); setEditing(null) }}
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
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Delete Patient Record?</h3>
              <p className="text-sm text-gray-400 mb-5">All treatment history will be permanently deleted.</p>
              <div className="flex gap-2">
                <button onClick={() => setConfirmDelete(null)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400">
                  Cancel
                </button>
                <button onClick={() => { deletePatient(confirmDelete); setConfirmDelete(null) }}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all">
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

function PatientModal({ patient, onClose, onEdit }: { patient: Patient; onClose: () => void; onEdit: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
      onClick={onClose}>
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
        onClick={e => e.stopPropagation()}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold"
              style={{ background: `hsl(${(patient.name.charCodeAt(0) * 137) % 360}, 60%, 50%)` }}>
              {patient.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">{patient.name}</h3>
              <p className="text-xs text-gray-400">{patient.age}y · {patient.gender} · {patient.phone}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={onEdit} className="p-2 rounded-xl hover:bg-yellow-50 text-gray-400 hover:text-yellow-500 transition-all">
              <Edit2 className="w-4 h-4" />
            </button>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-5">
          {/* Info */}
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Phone', patient.phone], ['Email', patient.email ?? '—'],
              ['Address', patient.address ?? '—'],
              ['Member Since', patient.createdAt],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl p-3" style={{ background: 'rgba(183,110,121,0.05)', border: '1px solid rgba(183,110,121,0.1)' }}>
                <p className="text-xs text-gray-400 mb-0.5">{l}</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">{v}</p>
              </div>
            ))}
          </div>

          {/* Treatment history */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Treatment History ({patient.treatmentHistory.length})
            </p>
            {patient.treatmentHistory.length > 0 ? (
              <div className="space-y-2">
                {patient.treatmentHistory.map(t => (
                  <div key={t.id} className="flex items-start justify-between px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800">
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">{t.treatmentName}</p>
                      {t.notes && <p className="text-xs text-gray-400 mt-0.5">{t.notes}</p>}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">{t.date}</p>
                      <p className="text-xs text-gray-400">{t.doctor}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic">No treatment history</p>
            )}
          </div>

          {patient.notes && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Notes</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed bg-gray-50 dark:bg-gray-800 rounded-xl p-3">{patient.notes}</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <a href={`https://wa.me/91${patient.phone}`} target="_blank" rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
            💬 Send WhatsApp Message
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

function PatientForm({ initial, onSave, onClose }: {
  initial?: Patient; onSave: (data: Omit<Patient, 'id' | 'createdAt' | 'treatmentHistory'>) => void; onClose: () => void
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    phone: initial?.phone ?? '',
    age: initial?.age ?? 0,
    gender: initial?.gender ?? 'female' as Patient['gender'],
    email: initial?.email ?? '',
    address: initial?.address ?? '',
    notes: initial?.notes ?? '',
  })
  const f = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))
  const inputCls = 'w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-white outline-none focus:border-rose-400 transition-all'

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-900 dark:text-white text-lg"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            {initial ? 'Edit Patient' : 'Add New Patient'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Full Name *</label>
              <input value={form.name} onChange={f('name')} placeholder="Patient name" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Phone *</label>
              <input value={form.phone} onChange={f('phone')} placeholder="10-digit number" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Age</label>
              <input value={form.age || ''} onChange={e => setForm(p => ({ ...p, age: parseInt(e.target.value) || 0 }))} type="number" placeholder="Age" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Gender</label>
              <select value={form.gender} onChange={f('gender')} className={inputCls}>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Email</label>
              <input value={form.email} onChange={f('email')} placeholder="email@example.com" className={inputCls} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Address</label>
              <input value={form.address} onChange={f('address')} placeholder="City, State" className={inputCls} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Notes</label>
              <textarea value={form.notes} onChange={f('notes')} rows={2} placeholder="Medical notes..." className={`${inputCls} resize-none`} />
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400">Cancel</button>
          <button
            onClick={() => { if (form.name && form.phone) { onSave(form); onClose() } }}
            className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
            {initial ? 'Update Patient' : 'Add Patient'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
