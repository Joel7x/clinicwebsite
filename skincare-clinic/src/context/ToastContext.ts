import { createContext, useContext } from 'react'
import type { Toast } from '../components/ToastNotification'

interface ToastContextType {
  addToast: (type: Toast['type'], message: string, duration?: number) => void
}

export const ToastContext = createContext<ToastContextType>({
  addToast: () => {},
})

export const useToast = () => useContext(ToastContext)
