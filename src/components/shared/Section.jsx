import { cn } from '../../lib/cn'

export default function Section({
  id,
  className = '',
  children,
  tone = 'default',
  rule = false,
  ...props
}) {
  return (
    <section
      id={id}
      className={cn(
        'section-shell',
        tone === 'soft' && 'bg-background-soft',
        rule && 'section-rule',
        className,
      )}
      {...props}
    >
      <div className="container-site">{children}</div>
    </section>
  )
}
