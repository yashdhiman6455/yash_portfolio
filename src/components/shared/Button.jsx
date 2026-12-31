import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'
import MagneticButton from './MagneticButton'

export function AnimatedArrow({ size = 15, className = '' }) {
  return (
    <ArrowUpRight
      size={size}
      aria-hidden="true"
      className={cn(
        'shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
        className,
      )}
    />
  )
}

const base =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]'

const variants = {
  primary:
    'accent-gradient-bg text-white shadow-[0_10px_26px_-14px_rgb(37,99,235,0.8)] hover:shadow-[0_16px_34px_-14px_rgb(37,99,235,0.7)] hover:brightness-[1.06]',
  secondary:
    'border border-line-strong bg-card text-foreground hover:border-accent-strong/35 hover:bg-card-muted hover:shadow-[var(--shadow-card)]',
  ghost: 'text-muted hover:text-foreground hover:bg-card-muted',
  link: 'rounded-none px-0 py-0 text-foreground hover:text-accent',
}

const sizes = {
  sm: 'px-4 py-2 text-[13px]',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-[15px]',
  link: 'text-sm',
}

export default function Button({
  as,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  magnetic = false,
  target,
  rel,
  onClick,
  type,
  disabled,
  download,
  ariaLabel,
  children,
  ...props
}) {
  const Tag = as || (href ? 'a' : 'button')
  const isExternal = typeof href === 'string' && href.startsWith('http')
  const isLinkVariant = variant === 'link'

  const element = (
    <Tag
      href={Tag === 'a' ? href : undefined}
      type={Tag === 'button' ? type || 'button' : undefined}
      target={isExternal ? '_blank' : target}
      rel={isExternal ? 'noopener noreferrer' : rel}
      onClick={onClick}
      disabled={disabled}
      download={Tag === 'a' ? download : undefined}
      aria-label={ariaLabel}
      {...props}
      className={cn(
        base,
        variants[variant],
        isLinkVariant ? sizes.link : sizes[size] || sizes.md,
        className,
      )}
    >
      {children}
    </Tag>
  )

  if (magnetic && !disabled) {
    return <MagneticButton strength={0.14}>{element}</MagneticButton>
  }

  return element
}
