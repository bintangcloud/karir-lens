import { useEffect, useRef, useState } from 'react'

const INITIAL_STYLES = {
  'fade-up': 'opacity-0 translate-y-7',
  'fade-down': 'opacity-0 -translate-y-7',
  'fade-left': 'opacity-0 translate-x-7',
  'fade-right': 'opacity-0 -translate-x-7',
  'zoom-in': 'opacity-0 scale-95',
}

export default function Reveal({
  children,
  animation = 'fade-up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible
          ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
          : INITIAL_STYLES[animation] || INITIAL_STYLES['fade-up']
      } ${className}`}
    >
      {children}
    </div>
  )
}
