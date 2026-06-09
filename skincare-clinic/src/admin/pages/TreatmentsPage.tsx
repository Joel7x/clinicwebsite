import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, X, Stethoscope, IndianRupee, Clock, ToggleLeft, ToggleRight } from 'lucide-react'
import { useAdmin } from '../useAdminStore'
import type { Treatment } from '../types'

const CATEGORIES = ['Medical', 'Advanced', 'Laser', 'Facial', 'Cosmetic', 'Hair', 'Other']

export default function TreatmentsPage() {
  const { treatments, addTreatment, updateTreatment, deleteTreatment } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Treatment | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [catFilter, setCatFilter] = useState('all')

  const filtered = catFilter === 'all' ? treatments : treatments.filter(t => t.category === catFilter)

  const CAT_COLORS: Record<string, string> = {
    Medical: '#b76e79', Advanced: '#1a5276', Laser: '#8b5cf6',
    Facial: '#f59e0b', Cosmetic: '#ec4899', Hair: '#22c55e', Other: '#64748b',
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Treatment Manager</h2>
          <p className="text-xs text-gray-400">{treatments.length} services · {treatments.filter(t => t.isActive).length} active</p>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowForm(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)', boxShadow: '0 4px 15px rgba(183,110,121,0.3)' }}>
          <Plus className="w-4 h-4" /> Add Treatment
        </motion.button>
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 flex-wrap">
        {['all', ...CATEGORIES].map(cat => (
          <button key={cat}
            onClick={() => setCatFilter(cat)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
            style={catFilter === cat
              ? cat === 'all' ? { background: '#374151', color: 'white' } : { background: `${CAT_COLORS[cat]}20`, color: CAT_COLORS[cat], border: `1px solid ${CAT_COLORS[cat]}40` }
              : { background: '#f9fafb', color: '#6b7280', border: '1px solid #e5e7eb' }
            }>
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      {/* Treatment grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence>
          {filtered.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.04 }}
              className={`rounded-2xl bg-white dark:bg-gray-900 p-4 hover:shadow-lg transition-all ${!t.isActive ? 'opacity-60' : ''}`}
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}
            >
              {/* Category badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-lg"
                  style={{ background: `${CAT_COLORS[t.category] ?? '#64748b'}15`, color: CAT_COLORS[t.category] ?? '#64748b' }}>
                  {t.category}
                </span>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateTreatment(t.id, { isActive: !t.isActive })}
                    className="text-gray-400 hover:text-blue-500 transition-colors">
                    {t.isActive
                      ? <ToggleRight className="w-5 h-5 text-green-500" />
                      : <ToggleLeft className="w-5 h-5" />}
                  </button>
                  <button onClick={() => setEditing(t)}
                    className="p-1.5 rounded-lg hover:bg-yellow-50 dark:hover:bg-yellow-900/20 text-gray-400 hover:text-yellow-500 transition-all">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setConfirmDelete(t.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${CAT_COLORS[t.category] ?? '#64748b'}15` }}>
                <Stethoscope className="w-5 h-5" style={{ color: CAT_COLORS[t.category] ?? '#64748b' }} />
              </div>

              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1 line-clamp-1">{t.name}</h3>
              <p className="text-xs text-gray-400 line-clamp-2 mb-3">{t.description}</p>

              <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800">
                <div className="flex items-center gap-1 text-sm font-bold text-gray-900 dark:text-white">
                  <IndianRupee className="w-3.5 h-3.5" />
                  {t.price.toLocaleString('en-IN')}
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  {t.duration} min
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 text-sm">
            <Stethoscope className="w-8 h-8 mx-auto mb-2 opacity-30" />
            No treatments found
          </div>
        )}
      </div>

      {/* Form modal */}
      <AnimatePresence>
        {(showForm || editing) && (
          <TreatmentForm
            initial={editing ?? undefined}
            onSave={data => {
              if (editing) { updateTreatment(editing.id, data); setEditing(null) }
              else { addTreatment(data); setShowForm(false) }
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
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Delete Treatment?</h3>
              <p className="text-sm text-gray-400 mb-5">This will permanently remove the service.</p>
              <div className="flex gap-2">
                <button onClick={() => setConfirmDelete(null)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400">Cancel</button>
                <button onClick={() => { deleteTreatment(confirmDelete); setConfirmDelete(null) }}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function TreatmentForm({ initial, onSave, onClose }: {
  initial?: Treatment; onSave: (data: Omit<Treatment, 'id' | 'createdAt'>) => void; onClose: () => void
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    description: initial?.description ?? '',
    price: initial?.price ?? 0,
    duration: initial?.duration ?? 30,
    category: initial?.category ?? 'Medical',
    isActive: initial?.isActive ?? true,
    imageUrl: initial?.imageUrl ?? '',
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
          <h3 className="font-bold text-gray-900 dark:text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
            {initial ? 'Edit Treatment' : 'Add Treatment'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Treatment Name *</label>
            <input value={form.name} onChange={f('name')} placeholder="e.g. Acne Treatment" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Description</label>
            <textarea value={form.description} onChange={f('description')} rows={2} placeholder="Brief description..." className={`${inputCls} resize-none`} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Price (₹) *</label>
              <input value={form.price || ''} onChange={e => setForm(p => ({ ...p, price: parseInt(e.target.value) || 0 }))} type="number" placeholder="1500" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Duration (min)</label>
              <input value={form.duration || ''} onChange={e => setForm(p => ({ ...p, duration: parseInt(e.target.value) || 30 }))} type="number" placeholder="30" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Category</label>
              <select value={form.category} onChange={f('category')} className={inputCls}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Status</label>
              <select value={form.isActive ? 'active' : 'inactive'} onChange={e => setForm(p => ({ ...p, isActive: e.target.value === 'active' }))} className={inputCls}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400">Cancel</button>
          <button onClick={() => { if (form.name) { onSave(form); onClose() } }}
            className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
            {initial ? 'Update' : 'Add Treatment'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
