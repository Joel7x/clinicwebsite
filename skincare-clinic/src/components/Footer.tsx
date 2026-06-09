import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Share2, Globe, Video, Link2, ArrowUp } from 'lucide-react'

const services = [
  'Acne Treatment',
  'Pigmentation',
  'Anti-Aging',
  'Laser Treatments',
  'Hair Loss Treatment',
  'Skin Brightening',
  'Dermatology Consultation',
  'Cosmetic Dermatology',
]

const quickLinks = [
  { label: 'About Dr. Gaikwad', href: '#about' },
  { label: 'Book Appointment', href: '#appointment' },
  { label: 'Online Consultation', href: '#appointment' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Patient Portal', href: '#' },
]

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d1b2a 50%, #0a1628 100%)' }}
    >
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #b76e79, transparent)' }} />

      {/* Bg orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #b76e79, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #2e86c1, transparent)' }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Main footer content */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-rose-400/30 flex-shrink-0"
                style={{ boxShadow: '0 2px 10px rgba(183,110,121,0.3)' }}>
                <img
                  src="/Doc Image.jpg"
                  alt="Dr. Vaishali Gaikwad"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div
                  className="text-white font-bold text-lg leading-none"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  SkinCare Clinic
                </div>
                <div className="text-rose-400 text-xs">Dr. Vaishali Gaikwad</div>
              </div>
            </div>

            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Premium dermatology clinic offering advanced skin, hair, and cosmetic treatments
              with compassionate, personalized care.
            </p>

            {/* Contact quick links */}
            <div className="space-y-2.5">
              {[
                { icon: Phone, value: '+91 7447665524', href: 'tel:+917447665524' },
                { icon: Mail, value: 'contact@skincareclinic.com', href: 'mailto:contact@skincareclinic.com' },
                { icon: MapPin, value: 'Clinic Address, City', href: '#' },
              ].map((item, i) => (
                <a key={i} href={item.href}
                  className="flex items-center gap-2 text-white/50 hover:text-rose-400 transition-colors text-xs group"
                >
                  <item.icon className="w-3.5 h-3.5 text-rose-500 group-hover:text-rose-400 flex-shrink-0" />
                  {item.value}
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="flex items-center gap-2 mt-5">
              {[
                { icon: Share2, href: '#', color: '#E1306C' },
                { icon: Globe, href: '#', color: '#1877F2' },
                { icon: Video, href: '#', color: '#FF0000' },
                { icon: Link2, href: '#', color: '#1DA1F2' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <s.icon className="w-3.5 h-3.5 text-white/60 hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-white font-bold text-sm mb-5 uppercase tracking-wider"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="text-white/50 hover:text-rose-400 text-xs transition-colors text-left flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-rose-600 group-hover:bg-rose-400 transition-colors" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-white font-bold text-sm mb-5 uppercase tracking-wider"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/50 hover:text-rose-400 text-xs transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-rose-600 group-hover:bg-rose-400 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Appointment CTA */}
          <div>
            <h4
              className="text-white font-bold text-sm mb-5 uppercase tracking-wider"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Book Appointment
            </h4>
            <div
              className="rounded-2xl p-5"
              style={{
                background: 'rgba(183,110,121,0.1)',
                border: '1px solid rgba(183,110,121,0.2)',
              }}
            >
              <p className="text-white/60 text-xs leading-relaxed mb-4">
                Ready to start your skin transformation? Book a consultation with Dr. Vaishali Gaikwad today.
              </p>
              <button
                onClick={() => scrollTo('#appointment')}
                className="w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 mb-2"
                style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/917447665524"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 rounded-xl text-white text-sm font-semibold text-center transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
              >
                WhatsApp Us
              </a>
            </div>

            {/* Timing */}
            <div className="mt-4 text-xs text-white/40 space-y-1">
              <p>Mon – Fri: 9 AM – 7 PM</p>
              <p>Saturday: 9 AM – 5 PM</p>
              <p>Sunday: By Appointment</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="py-5 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <div className="flex flex-wrap items-center gap-4 text-xs text-white/35">
            <span>© 2024 SkinCare Clinic. All rights reserved.</span>
            <span>·</span>
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-rose-400 transition-colors">Terms & Conditions</a>
            <span>·</span>
            <a href="#" className="hover:text-rose-400 transition-colors">Cookie Policy</a>
          </div>

          <motion.button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'rgba(183,110,121,0.2)',
              border: '1px solid rgba(183,110,121,0.3)',
            }}
            whileHover={{ scale: 1.1 }}
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
