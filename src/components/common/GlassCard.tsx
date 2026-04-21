import { motion } from 'framer-motion'
import { ReactNode, CSSProperties } from 'react'

interface GlassCardProps {
  children: ReactNode
  style?: CSSProperties
  hover?: boolean
}

export function GlassCard({ children, style, hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 20px 25px rgba(0, 0, 0, 0.15)',
        transition: 'all 300ms',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}
