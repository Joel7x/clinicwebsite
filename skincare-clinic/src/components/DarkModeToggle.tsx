import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

interface Props {
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}

export default function DarkModeToggle({ darkMode, setDarkMode }: Props) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      onClick={() => setDarkMode(!darkMode)}
      className="fixed bottom-8 left-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
      style={{
        background: darkMode
          ? 'linear-gradient(135deg, #1a3a5c, #2e86c1)'
          : 'linear-gradient(135deg, #b76e79, #8b4a52)',
        boxShadow: darkMode
          ? '0 4px 20px rgba(46,134,193,0.4)'
          : '0 4px 20px rgba(183,110,121,0.4)',
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle dark mode"
    >
      {darkMode ? <Sun className="text-white w-5 h-5" /> : <Moon className="text-white w-5 h-5" />}
    </motion.button>
  )
}
