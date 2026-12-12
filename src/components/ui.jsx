import { useState } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SafeImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className={`bg-sand ${className}`} />
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`bg-sand ${className}`} />
}

// Live open/closed status in India time, computed from the hours list
export function getStatus(hours) {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
  const day = now.getDay()
  const slot = hours[day].open
  const mins = now.getHours() * 60 + now.getMinutes()
  return { day, isOpen: !!slot && mins >= slot[0] * 60 && mins < slot[1] * 60 }
}
