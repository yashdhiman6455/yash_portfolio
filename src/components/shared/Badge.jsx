import { cn } from '../../lib/cn'

const variants = {
  accent: 'border-accent-strong/20 bg-accent/8 text-accent',
  teal: 'border-accent-teal/25 bg-accent-teal/8 text-accent-teal',
  status: 'border-status/25 bg-status/8 text-status',
  neutral: 'border-line-strong bg-card-muted text-muted',
  outline: 'border-line-strong text-muted',
}

export default function Badge({ variant = 'neutral', className = '', children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-tight',
        variants[variant] || variants.neutral,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
