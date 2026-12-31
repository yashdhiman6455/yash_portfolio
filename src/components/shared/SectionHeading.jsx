import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  split = false,
  action,
  className = '',
}) {
  const reduce = useReducedMotion()
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, y: 18 }
  const visible = { opacity: 1, y: 0 }

  return (
    <motion.div
      className={`mb-12 md:mb-16 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: reduce ? 0 : 0.08 }}
    >
      <motion.div
        variants={{ hidden, visible }}
        transition={{ duration: 0.55, ease: EASE }}
        className="flex items-center gap-3.5"
      >
        {index != null && (
          <span className="type-kicker font-medium text-accent">
            {String(index).padStart(2, '0')}
          </span>
        )}
        <span className="h-px w-10 accent-hairline" aria-hidden="true" />
        <span className="type-kicker text-muted">{eyebrow}</span>
      </motion.div>

      {split ? (
        <div className="mt-6 grid gap-6 border-t border-line pt-7 md:grid-cols-[1fr_1fr] md:items-end md:gap-12">
          <motion.h2
            variants={{ hidden, visible }}
            transition={{ duration: 0.7, ease: EASE }}
            className="type-h2 balance-text font-semibold text-foreground"
          >
            {title}
          </motion.h2>
          {(description || action) && (
            <motion.div
              variants={{ hidden, visible }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex flex-col items-start gap-5"
            >
              {description && (
                <p className="max-w-xl text-[15px] leading-relaxed text-muted md:text-base">
                  {description}
                </p>
              )}
              {action}
            </motion.div>
          )}
        </div>
      ) : (
        <>
          <motion.h2
            variants={{ hidden, visible }}
            transition={{ duration: 0.7, ease: EASE }}
            className="type-h2 balance-text mt-5 font-semibold text-foreground"
          >
            {title}
          </motion.h2>
          {(description || action) && (
            <motion.div
              variants={{ hidden, visible }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mt-4 flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between"
            >
              {description && (
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted md:text-base">
                  {description}
                </p>
              )}
              {action}
            </motion.div>
          )}
        </>
      )}
    </motion.div>
  )
}
