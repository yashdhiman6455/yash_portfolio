import { motion, useReducedMotion } from 'framer-motion'
import { site, skillCategories } from '../../config/site'
import { EASE } from '../../lib/motion'

function buildItems() {
  const fromCategories = skillCategories.flatMap((c) => c.skills)
  return [...new Set([...site.techStack, ...fromCategories])]
}

function MarqueeRow({ items, duplicate = false }) {
  return (
    <div className="flex items-center gap-10 pr-10">
      {items.map((item) => (
        <span key={`${duplicate ? 'dup-' : ''}${item}`} className="flex items-center gap-10">
          <span className="whitespace-nowrap font-display text-[15px] font-medium tracking-tight text-muted transition-colors duration-300 hover:text-foreground sm:text-base">
            {item}
          </span>
          <span className="h-1 w-1 shrink-0 rounded-full bg-accent-strong/35" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export default function TechStrip() {
  const reduce = useReducedMotion()
  const items = buildItems()

  return (
    <div className="section-rule border-b border-line-strong py-8 md:py-10">
      <div className="container-site">
        <motion.div
          className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="type-kicker shrink-0 text-faint">Built with</p>
          <div
            className="marquee-wrap mask-fade-x min-w-0 flex-1 overflow-hidden"
            aria-label={`Technologies and tools: ${items.join(', ')}`}
          >
            {reduce ? (
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {items.map((item) => (
                  <span key={item} className="font-display text-sm font-medium text-muted">
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <div className="marquee-track">
                <MarqueeRow items={items} />
                <MarqueeRow items={items} duplicate />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
