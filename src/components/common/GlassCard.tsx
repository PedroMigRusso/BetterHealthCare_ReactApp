import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={`
        bg-white/30 backdrop-blur-2xl 
        border border-white/40 
        rounded-2xl shadow-2xl
        hover:shadow-3xl hover:border-white/60
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
