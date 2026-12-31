import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'

export default function Reveal({ children, className = '', delay = 0, y = 22, clip = false }) {
  const reduce = useReducedMotion()
  const initial = reduce
    ? { opacity: 0 }
    : clip
      ? { opacity: 0, clipPath: 'inset(0 0 12% 0)' }
      : { opacity: 0, y }

  const visible = reduce
    ? { opacity: 1 }
    : clip
      ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
      : { opacity: 1, y: 0 }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  )
}
