import { useState, useEffect, useCallback, lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import TreatmentCategories from './components/TreatmentCategories'
import BeforeAfter from './components/BeforeAfter'
import SmartQueueAppointment from './components/SmartQueueAppointment'
import TrackMyToken from './components/TrackMyToken'
import OnlineConsultation from './components/OnlineConsultation'
import Testimonials from './components/Testimonials'
import ClinicFacilities from './components/ClinicFacilities'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import DarkModeToggle from './components/DarkModeToggle'
import ScrollProgress from './components/ScrollProgress'
import CursorSpotlight from './components/CursorSpotlight'
import WhatsAppFloat from './components/WhatsAppFloat'
import MobileBottomBar from './components/MobileBottomBar'
import CookieConsent from './components/CookieConsent'
import ToastNotification from './components/ToastNotification'
import type { Toast } from './components/ToastNotification'
import AwardsStrip from './components/AwardsStrip'
import TreatmentTimeline from './components/TreatmentTimeline'
import BlogSection from './components/BlogSection'
import TrustAndCare from './components/TrustAndCare'
import DoctorIntro from './components/DoctorIntro'

const AdminApp = lazy(() => import('./admin/AdminApp'))
import { ToastContext } from './context/ToastContext'

function ClinicWebsite({
  darkMode, setDarkMode, toasts, dismissToast,
}: {
  darkMode: boolean; setDarkMode: (v: boolean) => void
  toasts: Toast[]; dismissToast: (id: string) => void
}) {
  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-white dark:bg-gray-950 transition-colors duration-300">
        <ScrollProgress />
        <CursorSpotlight />
        <Navbar darkMode={darkMode} showBanner={false} />
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        <WhatsAppFloat />
        <MobileBottomBar />
        <CookieConsent />
        <ToastNotification toasts={toasts} onDismiss={dismissToast} />
        <main className="pb-16 lg:pb-0">
          <Hero />
          <AwardsStrip />
          <TrustAndCare />
          <About />
          <DoctorIntro />
          <WhyChooseUs />
          <Services />
          <TreatmentCategories />
          <TreatmentTimeline />
          <BeforeAfter />
          <SmartQueueAppointment />
          <TrackMyToken />
          <OnlineConsultation />
          <Testimonials />
          <ClinicFacilities />
          <BlogSection />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const addToast = useCallback((type: Toast['type'], message: string, duration?: number) => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { id, type, message, duration }])
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  if (isAdmin) {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
          <div className="text-center">
            <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-white/50 text-sm">Loading Admin Dashboard...</p>
          </div>
        </div>
      }>
        <AdminApp darkMode={darkMode} setDarkMode={setDarkMode} />
      </Suspense>
    )
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      <Routes>
        <Route
          path="*"
          element={
            <ClinicWebsite
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              toasts={toasts}
              dismissToast={dismissToast}
            />
          }
        />
      </Routes>
    </ToastContext.Provider>
  )
}

export default App
