import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(media.matches)
    sync()

    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!isDesktop) return

    const move = (e) => setPosition({ x: e.clientX, y: e.clientY })
    const enter = () => setActive(true)
    const leave = () => setActive(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseenter', enter)
    window.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseenter', enter)
      window.removeEventListener('mouseleave', leave)
    }
  }, [isDesktop])

  if (!isDesktop) return null

  return (
    <motion.div
      className="pointer-events-none fixed z-[90] hidden h-10 w-10 rounded-full border border-accent/70 bg-white/5 lg:block"
      animate={{ x: position.x - 20, y: position.y - 20, scale: active ? 1 : 0 }}
      transition={{ type: 'spring', damping: 24, stiffness: 260, mass: 0.5 }}
    />
  )
}
