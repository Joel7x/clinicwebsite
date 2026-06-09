import { motion } from 'framer-motion'
import {
  CalendarCheck, Users, Hash, CheckCircle2, IndianRupee,
  Video, TrendingUp, Clock, ArrowUp,
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { useAdmin } from '../useAdminStore'
import { useQueueStore } from '../../hooks/useQueueStore'

const PIE_COLORS = ['#b76e79','#1a5276','#22c55e','#f59e0b','#8b5cf6','#64748b']

function StatCard({
  icon: Icon, label, value, sub, color, delay,
}: {
  icon: typeof CalendarCheck; label: string; value: string | number
  sub?: string; color: string; delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-2xl p-5 relative overflow-hidden"
      style={{
        background: 'white',
        boxShadow: `0 4px 24px ${color}18`,
        border: `1px solid ${color}20`,
      }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5"
        style={{ background: `radial-gradient(circle, ${color}, transparent)`, transform: 'translate(40%, -40%)' }} />
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{label}</p>
          <p className="text-3xl font-black text-gray-900 dark:text-white leading-none">{value}</p>
          {sub && (
            <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
              <ArrowUp className="w-3 h-3 text-green-500" />
              {sub}
            </p>
          )}
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
    </motion.div>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 px-4 py-3 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{label}</p>
      {payload.map((p: { color: string; name: string; value: number }, i: number) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <span className="font-bold">{p.value}</span></p>
      ))}
    </div>
  )
}

export default function Overview() {
  const {
    todayAppointments, completed, waiting, inConsult, videoToday,
    revenueToday, chartWeekly, chartMonthly, chartTreatments, patients,
  } = useAdmin()
  const { state: queue } = useQueueStore()

  const stats = [
    { icon: CalendarCheck, label: "Today's Appointments", value: todayAppointments.length, sub: '+12% from yesterday', color: '#b76e79', delay: 0 },
    { icon: Users,         label: 'Patients Waiting',     value: waiting,                  sub: `${inConsult} in consultation`, color: '#1a5276', delay: 0.07 },
    { icon: Hash,          label: 'Current Token',        value: queue.currentServing || '—', sub: `Token ${queue.nextToken - 1} total`, color: '#8b5cf6', delay: 0.14 },
    { icon: CheckCircle2,  label: 'Completed Today',      value: completed,                sub: 'On track for target', color: '#22c55e', delay: 0.21 },
    { icon: IndianRupee,   label: 'Revenue Today',        value: `₹${revenueToday.toLocaleString('en-IN')}`, sub: '+8% from yesterday', color: '#f59e0b', delay: 0.28 },
    { icon: Video,         label: 'Online Consultations', value: videoToday,               sub: 'Video calls today', color: '#06b6d4', delay: 0.35 },
  ]

  // Recent appointments (last 5)
  const recentAppts = [...todayAppointments]
    .sort((a, b) => b.tokenNumber - a.tokenNumber)
    .slice(0, 5)

  const STATUS_STYLE: Record<string, { bg: string; color: string; label: string }> = {
    waiting:         { bg: '#fef3c7', color: '#92400e', label: 'Waiting' },
    called:          { bg: '#dbeafe', color: '#1e40af', label: 'Called' },
    in_consultation: { bg: '#ede9fe', color: '#5b21b6', label: 'In Consult' },
    completed:       { bg: '#dcfce7', color: '#166534', label: 'Completed' },
    cancelled:       { bg: '#fee2e2', color: '#991b1b', label: 'Cancelled' },
    no_show:         { bg: '#f3f4f6', color: '#6b7280', label: 'No Show' },
  }

  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Weekly appointments chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm">Weekly Overview</h3>
              <p className="text-xs text-gray-400">Appointments & Revenue this week</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-green-600 font-semibold bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-lg">
              <TrendingUp className="w-3 h-3" />
              +14%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartWeekly} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="colorAppts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b76e79" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#b76e79" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="appointments" name="Appointments" stroke="#b76e79" strokeWidth={2.5} fill="url(#colorAppts)" dot={{ fill: '#b76e79', r: 3, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Treatment distribution pie */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
        >
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Treatments Today</h3>
          <p className="text-xs text-gray-400 mb-4">Distribution by type</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={chartTreatments} cx="50%" cy="50%" innerRadius={40} outerRadius={68}
                dataKey="value" paddingAngle={3}>
                {chartTreatments.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any) => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {chartTreatments.slice(0, 4).map((t, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-gray-500 dark:text-gray-400 truncate max-w-[100px]">{t.name}</span>
                </div>
                <span className="font-semibold text-gray-700 dark:text-gray-300">{t.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Monthly bar chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="rounded-2xl bg-white dark:bg-gray-900 p-5"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm">Monthly Growth</h3>
            <p className="text-xs text-gray-400">Appointments & patient growth this year</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={chartMonthly} margin={{ top: 0, right: 0, bottom: 0, left: -20 }} barSize={10}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            <Bar dataKey="appointments" name="Appointments" fill="#b76e79" radius={[4, 4, 0, 0]} />
            <Bar dataKey="patients"     name="New Patients"  fill="#1a5276" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bottom row: recent appointments + patient stats */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent appointments */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 dark:text-white text-sm">Recent Appointments</h3>
            <a href="/admin/appointments" className="text-xs text-rose-500 hover:text-rose-600 font-semibold">View all →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left">
                  {['Token', 'Patient', 'Time', 'Treatment', 'Status'].map(h => (
                    <th key={h} className="pb-2.5 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {recentAppts.map(a => {
                  const s = STATUS_STYLE[a.status] ?? STATUS_STYLE.waiting
                  return (
                    <tr key={a.id}>
                      <td className="py-2.5 pr-4">
                        <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-700 text-xs font-black flex items-center justify-center">{a.tokenNumber}</span>
                      </td>
                      <td className="py-2.5 pr-4">
                        <p className="text-sm font-semibold text-gray-800 dark:text-white leading-none">{a.patientName}</p>
                        <p className="text-xs text-gray-400">{a.phone}</p>
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />{a.timeSlot}
                        </div>
                      </td>
                      <td className="py-2.5 pr-4">
                        <p className="text-xs text-gray-500 max-w-[120px] truncate">{a.treatment ?? '—'}</p>
                      </td>
                      <td className="py-2.5">
                        <span className="text-xs font-semibold px-2 py-1 rounded-lg"
                          style={{ background: s.bg, color: s.color }}>
                          {s.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
        >
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-4">Quick Stats</h3>
          <div className="space-y-4">
            {[
              { label: 'Total Patients', value: patients.length, max: 500, color: '#b76e79' },
              { label: 'Completion Rate', value: todayAppointments.length > 0 ? Math.round((completed / todayAppointments.length) * 100) : 0, max: 100, suffix: '%', color: '#22c55e' },
              { label: 'Queue Progress', value: todayAppointments.length > 0 ? Math.round(((completed + inConsult) / todayAppointments.length) * 100) : 0, max: 100, suffix: '%', color: '#1a5276' },
            ].map((s, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-gray-500 dark:text-gray-400 font-medium">{s.label}</span>
                  <span className="font-bold text-gray-800 dark:text-white">{s.value}{s.suffix ?? ''}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(s.value / s.max) * 100}%` }}
                    transition={{ duration: 1, delay: 0.7 + i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: s.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-gray-50 dark:border-gray-800 space-y-2.5">
            {[
              { label: 'Avg. Consultation', value: '18 min', icon: Clock },
              { label: 'Next appointment', value: todayAppointments.find(a => a.status === 'waiting')?.timeSlot ?? 'None', icon: CalendarCheck },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <item.icon className="w-3.5 h-3.5" />
                  {item.label}
                </div>
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
