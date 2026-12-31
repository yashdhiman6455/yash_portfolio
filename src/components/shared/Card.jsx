import { cn } from '../../lib/cn'

export function Card({
  as: Tag = 'div',
  interactive = true,
  padded = false,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        'surface-card',
        interactive && 'surface-hover',
        padded && 'p-6 sm:p-8',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Card

export function CardMedia({ className = '', children }) {
  return (
    <div className={cn('media-reveal overflow-hidden', className)}>{children}</div>
  )
}

export function CardBody({ className = '', children }) {
  return <div className={cn('p-6 sm:p-8', className)}>{children}</div>
}
