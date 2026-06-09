import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail, AlertCircle, Loader2, Sparkles } from 'lucide-react'
import { useAuth } from '../useAdminAuth'

export default function AdminLogin() {
  const { login, error, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password, remember)
  }

  const demoCredentials = [
    { label: 'Doctor',       email: 'doctor@clinic.com',    password: 'doctor123', color: '#1a5276', icon: '👩‍⚕️', desc: 'Full dashboard + analytics' },
    { label: 'Receptionist', email: 'reception@clinic.com', password: 'recep123',  color: '#b76e79', icon: '🗂️', desc: 'Queue + appointments + patients' },
  ]

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="hidden lg:flex flex-col justify-between w-[45%] p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 40%, #1a5276 70%, #b76e79 130%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #fff, transparent)', transform: 'translate(40%, -40%)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)', transform: 'translate(-40%, 40%)' }} />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg">SkinCare Admin</span>
          </div>

          {/* Doctor image */}
          <div className="flex items-center gap-4 mb-8">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/30"
                style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}>
                <img
                  src="/Doc Image.jpg"
                  alt="Dr. Vaishali Gaikwad"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-white flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-green-600" />
              </span>
            </div>
            <div>
              <p className="text-white font-bold text-base leading-tight">Dr. Vaishali Gaikwad</p>
              <p className="text-white/60 text-xs mt-0.5">MD Dermatology · Skin & Hair Specialist</p>
              <span className="text-[10px] font-semibold text-rose-200 bg-white/10 px-2 py-0.5 rounded-full mt-1 inline-block">
                ⭐ 4.9 · 5000+ Patients
              </span>
            </div>
          </div>

          <h1 className="text-4xl font-black text-white leading-tight mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Clinic Management<br />
            <span className="text-rose-300">Made Simple</span>
          </h1>
          <p className="text-white/60 text-base leading-relaxed max-w-xs">
            Manage appointments, track the queue, monitor patients, and grow your clinic — all in one place.
          </p>
        </div>

        <div className="relative z-10 space-y-4">
          {[
            { icon: '📅', text: 'Smart Queue & Appointment System' },
            { icon: '👥', text: 'Complete Patient Management' },
            { icon: '📊', text: 'Real-time Analytics & Reports' },
            { icon: '💬', text: 'WhatsApp Notifications Built-in' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-white/70 text-sm">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-800 dark:text-white">SkinCare Admin</span>
          </div>

          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-1"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Welcome back
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
            Sign in to the clinic management dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@clinic.com"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-rose-400 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Password</label>
                <button type="button" className="text-xs text-rose-500 hover:text-rose-600 font-medium">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-11 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-rose-400 transition-all"
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                className="w-4 h-4 rounded accent-rose-500 cursor-pointer" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Remember me for 30 days</span>
            </label>

            {/* Error */}
            {error && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all"
              style={{
                background: loading ? '#d4a0a7' : 'linear-gradient(135deg, #b76e79, #8b4a52)',
                boxShadow: loading ? 'none' : '0 8px 25px rgba(183,110,121,0.35)',
              }}
            >
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</> : 'Sign In'}
            </motion.button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8">
            <p className="text-xs text-gray-400 text-center mb-3 font-semibold uppercase tracking-wide">
              Quick Login
            </p>
            <div className="grid grid-cols-2 gap-3">
              {demoCredentials.map(cred => (
                <motion.button
                  key={cred.email}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => { setEmail(cred.email); setPassword(cred.password) }}
                  className="p-3 rounded-xl text-left border-2 transition-all hover:shadow-md"
                  style={{ borderColor: cred.color + '40', background: cred.color + '08' }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{cred.icon}</span>
                    <span className="text-sm font-bold" style={{ color: cred.color }}>{cred.label}</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-snug">{cred.desc}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
