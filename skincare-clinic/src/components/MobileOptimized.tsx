import { type ReactNode, useEffect, useState } from 'react'

interface MobileOptimizedProps {
  children: ReactNode
  mobileChildren?: ReactNode
  breakpoint?: number
}

export function MobileOptimized({ 
  children, 
  mobileChildren, 
  breakpoint = 768 
}: MobileOptimizedProps) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < breakpoint)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [breakpoint])

  if (isMobile && mobileChildren) {
    return <>{mobileChildren}</>
  }

  return <>{children}</>
}

// Hook for responsive values
export function useResponsive() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return {
    ...windowSize,
    isMobile: windowSize.width < 768,
    isTablet: windowSize.width >= 768 && windowSize.width < 1024,
    isDesktop: windowSize.width >= 1024,
    isSmallMobile: windowSize.width < 640,
  }
}

// Responsive Image component
interface ResponsiveImageProps {
  src: string
  alt: string
  className?: string
  mobileSrc?: string
  loading?: 'lazy' | 'eager'
}

export function ResponsiveImage({ 
  src, 
  alt, 
  className = '', 
  mobileSrc,
  loading = 'lazy' 
}: ResponsiveImageProps) {
  const { isMobile } = useResponsive()
  const imageSrc = isMobile && mobileSrc ? mobileSrc : src

  return (
    <img 
      src={imageSrc} 
      alt={alt} 
      className={`w-full h-auto ${className}`}
      loading={loading}
    />
  )
}

// Touch-friendly button wrapper
interface TouchButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  ariaLabel?: string
}

export function TouchButton({ 
  children, 
  onClick, 
  className = '',
  ariaLabel 
}: TouchButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`min-h-[44px] min-w-[44px] flex items-center justify-center ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
