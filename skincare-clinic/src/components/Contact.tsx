import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Phone, Mail, MapPin, Clock, MessageCircle,
  Share2, Globe, Video
} from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7447665524',
    sub: 'Mon–Sat, 9 AM – 6 PM',
    href: 'tel:+917447665524',
    color: '#b76e79',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 7447665524',
    sub: 'Quick responses on WhatsApp',
    href: 'https://wa.me/917447665524',
    color: '#25D366',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@skincareclinic.com',
    sub: 'We reply within 24 hours',
    href: 'mailto:contact@skincareclinic.com',
    color: '#1a5276',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'SkinCare Clinic',
    sub: 'Clinic Address, City, State — 000000',
    href: '#',
    color: '#6c3483',
  },
]

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
  { day: 'Sunday', time: 'By Appointment Only' },
  { day: 'Public Holidays', time: 'Closed' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="section-padding bg-white dark:bg-gray-950" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge badge-rose mb-4">Contact Us</span>
          <h2 className="section-title gradient-text mb-4">Get in Touch</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            We're here to help. Reach out through any of our contact channels and we'll respond promptly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact cards + hours */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {/* Contact cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={i}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="glass-card rounded-2xl p-4 flex items-start gap-3 transition-all duration-300 hover:-translate-y-1 group"
                  style={{
                    boxShadow: '0 4px 15px rgba(183,110,121,0.06)',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ background: `${info.color}15` }}
                  >
                    <info.icon className="w-5 h-5" style={{ color: info.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
                      {info.label}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white leading-snug">
                      {info.value}
                    </p>
                    <p className="text-xs text-gray-400">{info.sub}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Clinic Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="rounded-2xl p-5"
              style={{
                background: 'linear-gradient(135deg, rgba(183,110,121,0.06), rgba(183,110,121,0.03))',
                border: '1px solid rgba(183,110,121,0.12)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-gray-900 dark:text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}>
                  Clinic Hours
                </h3>
              </div>
              <div className="space-y-2.5">
                {hours.map((h, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{h.day}</span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: h.time === 'Closed' ? '#ef4444' : '#b76e79' }}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-5 flex items-center gap-3"
            >
              <span className="text-sm text-gray-400">Follow us:</span>
              {[
                { icon: Share2, href: '#', color: '#E1306C', label: 'Instagram' },
                { icon: Globe, href: '#', color: '#1877F2', label: 'Facebook' },
                { icon: Video, href: '#', color: '#FF0000', label: 'YouTube' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                  style={{ background: `${social.color}15`, border: `1px solid ${social.color}25` }}
                  whileHover={{ scale: 1.1 }}
                >
                  <social.icon className="w-4 h-4" style={{ color: social.color }} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className="rounded-3xl overflow-hidden h-full min-h-[400px] relative"
              style={{
                boxShadow: '0 20px 60px rgba(183,110,121,0.1)',
                border: '1px solid rgba(183,110,121,0.1)',
              }}
            >
              {/* Map embed placeholder — replace src with actual Google Maps embed URL */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15130.427093948994!2d73.8567437!3d18.5204303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SkinCare Clinic Location"
              />

              {/* Map overlay card */}
              <div
                className="absolute bottom-4 left-4 right-4 glass-card rounded-2xl p-4"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #b76e79, #8b4a52)' }}
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm"
                      style={{ fontFamily: 'Playfair Display, serif' }}>
                      SkinCare Clinic
                    </p>
                    <p className="text-gray-500 text-xs">
                      Clinic Address, City, State — 000000
                    </p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-rose-600 font-semibold mt-1 inline-block hover:text-rose-700"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
