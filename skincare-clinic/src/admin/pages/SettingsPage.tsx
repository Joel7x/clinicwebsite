import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Phone, Mail, Link, MessageSquare, User, GraduationCap, IndianRupee, Users, CheckCircle2 } from 'lucide-react'
import { useAdmin } from '../useAdminStore'

export default function SettingsPage() {
  const { settings, updateSettings } = useAdmin()
  const [form, setForm] = useState({ ...settings })
  const [saved, setSaved] = useState(false)

  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))
  const fNum = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: parseInt(e.target.value) || 0 }))

  const handleSave = () => {
    updateSettings(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const inputCls = 'w-full px-3.5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-white outline-none focus:border-rose-400 transition-all'

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="rounded-2xl bg-white dark:bg-gray-900 p-5 space-y-4"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
      <h3 className="font-bold text-gray-900 dark:text-white text-sm border-b border-gray-50 dark:border-gray-800 pb-3">{title}</h3>
      {children}
    </div>
  )

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Settings</h2>
          <p className="text-xs text-gray-400">Manage clinic information and preferences</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-all"
          style={{
            background: saved ? 'linear-gradient(135deg, #22c55e, #16a34a)' : 'linear-gradient(135deg, #b76e79, #8b4a52)',
            boxShadow: '0 4px 15px rgba(183,110,121,0.3)',
          }}
        >
          {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved!' : 'Save Changes'}
        </motion.button>
      </div>

      {/* Clinic Info */}
      <Section title="🏥 Clinic Information">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">Clinic Name</label>
            <input value={form.clinicName} onChange={f('clinicName')} placeholder="Clinic name" className={inputCls} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">Address</label>
            <input value={form.address} onChange={f('address')} placeholder="Full address" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <Phone className="w-3 h-3 inline mr-1" />Phone
            </label>
            <input value={form.phone} onChange={f('phone')} placeholder="+91 XXXXXXXXXX" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <Mail className="w-3 h-3 inline mr-1" />Email
            </label>
            <input value={form.email} onChange={f('email')} placeholder="clinic@email.com" className={inputCls} />
          </div>
        </div>
      </Section>

      {/* Doctor Info */}
      <Section title="👩‍⚕️ Doctor Information">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <User className="w-3 h-3 inline mr-1" />Doctor Name
            </label>
            <input value={form.doctorName} onChange={f('doctorName')} placeholder="Dr. Full Name" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <GraduationCap className="w-3 h-3 inline mr-1" />Qualifications
            </label>
            <input value={form.doctorQualification} onChange={f('doctorQualification')} placeholder="MBBS, MD (Dermatology)" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">Experience</label>
            <input value={form.doctorExperience} onChange={f('doctorExperience')} placeholder="12+ Years" className={inputCls} />
          </div>
        </div>
      </Section>

      {/* Social Media */}
      <Section title="📱 Social Media & WhatsApp">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <Link className="w-3 h-3 inline mr-1" />Instagram URL
            </label>
            <input value={form.instagram ?? ''} onChange={f('instagram')} placeholder="https://instagram.com/..." className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <Link className="w-3 h-3 inline mr-1" />Facebook URL
            </label>
            <input value={form.facebook ?? ''} onChange={f('facebook')} placeholder="https://facebook.com/..." className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <MessageSquare className="w-3 h-3 inline mr-1" />WhatsApp Number
            </label>
            <input value={form.whatsapp ?? ''} onChange={f('whatsapp')} placeholder="10-digit number" className={inputCls} />
          </div>
        </div>
      </Section>

      {/* Pricing & Capacity */}
      <Section title="💰 Pricing & Capacity">
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <Users className="w-3 h-3 inline mr-1" />Max Daily Patients
            </label>
            <input value={form.maxDailyPatients || ''} onChange={fNum('maxDailyPatients')} type="number" placeholder="50" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <IndianRupee className="w-3 h-3 inline mr-1" />Clinic Visit Fee (₹)
            </label>
            <input value={form.consultationFee || ''} onChange={fNum('consultationFee')} type="number" placeholder="500" className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">
              <IndianRupee className="w-3 h-3 inline mr-1" />Video Consult Fee (₹)
            </label>
            <input value={form.videoConsultationFee || ''} onChange={fNum('videoConsultationFee')} type="number" placeholder="800" className={inputCls} />
          </div>
        </div>
      </Section>

      {/* WhatsApp message templates preview */}
      <div className="rounded-2xl bg-white dark:bg-gray-900 p-5"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}>
        <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-4">💬 WhatsApp Message Preview</h3>
        <div className="rounded-xl p-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
          style={{ background: '#e7fbd6', border: '1px solid #c3f3a2', fontFamily: 'monospace' }}>
          Hello [Patient Name],<br /><br />
          Your appointment with <strong>{form.doctorName}</strong> has been confirmed.<br /><br />
          📅 Date: [Date]<br />
          🕐 Time: [Time Slot]<br />
          🎫 Your Token Number: [Token]<br />
          🔔 Currently Serving: [Current Token]<br /><br />
          You can track your queue status live from the clinic website.<br /><br />
          Thank you for choosing {form.clinicName}! ✨
        </div>
      </div>
    </div>
  )
}
