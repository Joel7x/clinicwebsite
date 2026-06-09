/**
 * AdminApp — self-contained admin dashboard at /admin
 * Role-based routing:
 *   doctor       → lands on /admin (overview)
 *   receptionist → lands on /admin/queue
 */
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAdminAuth, AdminAuthContext } from './useAdminAuth'
import { useAdminStore, AdminStoreContext } from './useAdminStore'
import AdminLayout from './components/AdminLayout'
import AdminLogin from './pages/AdminLogin'
import Overview from './pages/Overview'
import QueuePage from './pages/QueuePage'
import AppointmentsPage from './pages/AppointmentsPage'
import PatientsPage from './pages/PatientsPage'
import TreatmentsPage from './pages/TreatmentsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import SettingsPage from './pages/SettingsPage'
import TVScreen from './pages/TVScreen'

function AdminRoutes({
  darkMode, setDarkMode,
}: {
  darkMode: boolean; setDarkMode: (v: boolean) => void
}) {
  const auth = useAdminAuth()

  if (!auth.user) {
    return (
      <AdminAuthContext.Provider value={auth}>
        <Routes>
          <Route path="*" element={<AdminLogin />} />
        </Routes>
      </AdminAuthContext.Provider>
    )
  }

  // Receptionist default page = queue; Doctor = overview
  const defaultPath = auth.user.role === 'receptionist' ? '/admin/queue' : '/admin'

  return (
    <AdminAuthContext.Provider value={auth}>
      <Routes>
        {/* TV screen — no sidebar */}
        <Route path="/admin/tv" element={<TVScreen />} />

        {/* All dashboard pages */}
        <Route
          path="/admin/*"
          element={
            <AdminLayout darkMode={darkMode} setDarkMode={setDarkMode}>
              <Routes>
                {/* Doctor routes */}
                <Route index element={
                  auth.user.role === 'receptionist'
                    ? <Navigate to="/admin/queue" replace />
                    : <Overview />
                } />
                <Route path="analytics"    element={
                  auth.user.role === 'receptionist'
                    ? <Navigate to={defaultPath} replace />
                    : <AnalyticsPage />
                } />
                <Route path="treatments"   element={
                  auth.user.role === 'receptionist'
                    ? <Navigate to={defaultPath} replace />
                    : <TreatmentsPage />
                } />
                <Route path="settings"     element={
                  auth.user.role === 'receptionist'
                    ? <Navigate to={defaultPath} replace />
                    : <SettingsPage />
                } />

                {/* Shared routes — both roles */}
                <Route path="queue"        element={<QueuePage />} />
                <Route path="appointments" element={<AppointmentsPage />} />
                <Route path="patients"     element={<PatientsPage />} />

                {/* Catch-all */}
                <Route path="*" element={<Navigate to={defaultPath} replace />} />
              </Routes>
            </AdminLayout>
          }
        />
      </Routes>
    </AdminAuthContext.Provider>
  )
}

export default function AdminApp({
  darkMode, setDarkMode,
}: {
  darkMode: boolean; setDarkMode: (v: boolean) => void
}) {
  const store = useAdminStore()
  return (
    <AdminStoreContext.Provider value={store}>
      <AdminRoutes darkMode={darkMode} setDarkMode={setDarkMode} />
    </AdminStoreContext.Provider>
  )
}
