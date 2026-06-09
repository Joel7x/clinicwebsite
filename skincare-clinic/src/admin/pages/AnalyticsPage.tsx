import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { TrendingUp, TrendingDown, Users, IndianRupee, CalendarCheck } from 'lucide-react'
import { useAdmin } from '../useAdminStore'

const PIE_COLORS = ['#b76e79','#1a5276','#22c55e','#f59e0b','#8b5cf6','#64748b']

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 px-4 py-3 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map((p: { color: string; name: string; value: number }, i: number) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <span className="font-bold">{p.value}</span></p>
      ))}
    </div>
  )
}

function KpiCard({ icon: Icon, label, value, change, color, delay }: {
  icon: typeof TrendingUp; label: string; value: string; change: number; color: string; delay: number
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      className="rounded-2xl bg-white dark:bg-gray-900 p-5"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <span className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-lg ${change >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
          {change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-2xl font-black text-gray-900 dark:text-white">{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{label}</p>
    </motion.div>
  )
}

export default function AnalyticsPage() {
  const { chartWeekly, chartMonthly, chartTreatments, patients } = useAdmin()

  // Revenue data from weekly
  const revenueData = chartWeekly.map(d => ({
    label: d.label,
    revenue: d.revenue,
    target: 25000,
  }))

  // Patient growth (simulated monthly)
  const patientGrowth = chartMonthly.map((d) => ({
    label: d.label,
    new: Math.floor(d.patients * 0.3),
    returning: Math.floor(d.patients * 0.7),
    total: d.patients,
  }))

  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={CalendarCheck} label="Appointments This Month" value="342" change={12}  color="#b76e79" delay={0} />
        <KpiCard icon={Users}         label="New Patients This Month" value={String(Math.round(patients.length * 0.4))} change={8} color="#1a5276" delay={0.07} />
        <KpiCard icon={IndianRupee}   label="Monthly Revenue"         value="₹2,40,000" change={15} color="#22c55e" delay={0.14} />
        <KpiCard icon={TrendingUp}    label="Avg. Daily Appointments"  value="38"     change={-3} color="#f59e0b" delay={0.21} />
      </div>

      {/* Charts grid */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Weekly appointments + revenue */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Daily Appointments (This Week)</h3>
          <p className="text-xs text-gray-400 mb-4">Appointments per day</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartWeekly}>
              <defs>
                <linearGradient id="ga1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#b76e79" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#b76e79" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="appointments" name="Appointments" stroke="#b76e79" strokeWidth={2.5} fill="url(#ga1)" dot={{ fill: '#b76e79', r: 3, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue vs Target */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.37 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Revenue vs Target</h3>
          <p className="text-xs text-gray-400 mb-4">Daily revenue this week</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} formatter={(v: any) => [typeof v === 'number' ? `₹${v.toLocaleString('en-IN')}` : v, '']} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="revenue" name="Revenue" fill="#b76e79" radius={[4,4,0,0]} />
              <Bar dataKey="target"  name="Target"  fill="#e5e7eb" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Monthly growth */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Patient Growth</h3>
          <p className="text-xs text-gray-400 mb-4">New vs returning patients by month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={patientGrowth} barSize={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="new"       name="New"       fill="#b76e79" radius={[4,4,0,0]} />
              <Bar dataKey="returning" name="Returning" fill="#1a5276" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Treatment distribution */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.51 }}
          className="rounded-2xl bg-white dark:bg-gray-900 p-5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Popular Treatments</h3>
          <p className="text-xs text-gray-400 mb-4">Booking distribution this month</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={chartTreatments} cx="50%" cy="50%" innerRadius={44} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {chartTreatments.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {chartTreatments.map((t, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                    <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]">{t.name}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{t.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Monthly appointments line */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.58 }}
        className="rounded-2xl bg-white dark:bg-gray-900 p-5"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}>
        <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Monthly Appointments Trend</h3>
        <p className="text-xs text-gray-400 mb-4">Year-to-date appointment volume</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartMonthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="appointments" name="Appointments" stroke="#b76e79" strokeWidth={2.5} dot={{ fill: '#b76e79', r: 4, strokeWidth: 0 }} />
            <Line type="monotone" dataKey="patients"     name="New Patients" stroke="#1a5276" strokeWidth={2.5} dot={{ fill: '#1a5276', r: 4, strokeWidth: 0 }} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}
