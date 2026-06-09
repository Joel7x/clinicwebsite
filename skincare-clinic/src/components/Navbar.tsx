import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Calendar } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

interface Props {
  darkMode: boolean
  showBanner?: boolean
}

export default function Navbar({ darkMode, showBanner = false }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  // Active section via IntersectionObserver (mod #3)
  const activeSection = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // No-op: placeholder for future announcement banner offset
  useEffect(() => {}, [])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'py-3 shadow-2xl' : 'py-5'}`}
        style={{
          top: showBanner ? '40px' : '0px',
          background: scrolled
            ? darkMode ? 'rgba(13,17,23,0.96)' : 'rgba(255,255,255,0.97)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(183,110,121,0.1)' : 'none',
        }}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <motion.button onClick={() => scrollTo('#home')} className="flex items-center gap-3" whileHover={{ scale: 1.02 }}>
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-rose-200/60 flex-shrink-0"
              style={{ boxShadow: '0 2px 10px rgba(183,110,121,0.25)' }}>
              <img
                src="/Doc Image.jpg"
                alt="Dr. Vaishali Gaikwad"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="text-left">
              <div
                className={`font-bold text-lg leading-none transition-colors ${scrolled ? (darkMode ? 'text-white' : 'text-gray-900') : 'text-white'}`}
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                SkinCare Clinic
              </div>
              <div className={`text-xs transition-colors ${scrolled ? 'text-rose-500' : 'text-rose-300'}`}>
                Dr. Vaishali Gaikwad
              </div>
            </div>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`text-sm font-medium transition-all duration-200 relative group ${
                    scrolled
                      ? darkMode ? 'text-gray-300 hover:text-rose-400' : 'text-gray-600 hover:text-rose-600'
                      : 'text-white/80 hover:text-white'
                  } ${isActive ? '!text-rose-500' : ''}`}
                >
                  {link.label}
                  {/* Active/hover underline */}
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? '100%' : '0%',
                      background: 'linear-gradient(90deg, #b76e79, #d4a0a7)',
                    }}
                  />
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 w-0 group-hover:w-full opacity-50"
                    style={{ background: 'linear-gradient(90deg, #b76e79, #d4a0a7)' }}
                  />
                </button>
              )
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+917447665524"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled ? (darkMode ? 'text-gray-300' : 'text-gray-600') : 'text-white/80'
              } hover:text-rose-500`}
            >
              <Phone className="w-4 h-4" />
              +91 7447665524
            </a>
            <button onClick={() => scrollTo('#appointment')} className="btn-primary !py-2.5 !px-5 text-sm">
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? (darkMode ? 'text-white' : 'text-gray-700') : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-30 pt-20 pb-6 px-6 shadow-2xl"
            style={{
              background: darkMode ? 'rgba(13,17,23,0.98)' : 'rgba(255,255,255,0.98)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.replace('#', '')
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => scrollTo(link.href)}
                    className={`text-left text-base font-medium py-2 border-b transition-colors flex items-center gap-2 ${
                      darkMode ? 'border-gray-800' : 'border-gray-100'
                    } ${isActive ? 'text-rose-500' : darkMode ? 'text-gray-300 hover:text-rose-400' : 'text-gray-700 hover:text-rose-600'}`}
                  >
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-rose-500 flex-shrink-0" />}
                    {link.label}
                  </motion.button>
                )
              })}
              <button onClick={() => scrollTo('#appointment')} className="btn-primary mt-4 justify-center">
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
