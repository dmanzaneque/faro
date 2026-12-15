import type { ReactNode } from 'react'
import type { Icon } from '@tabler/icons-react'

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps {
  /** Texto de la etiqueta. */
  children: ReactNode
  /** Color según el significado. Por defecto, `neutral`. */
  variant?: BadgeVariant
  /** Tamaño de la etiqueta. Por defecto, `md`. */
  size?: BadgeSize
  /** Icono de Tabler opcional a la izquierda del texto. */
  icon?: Icon
  /** Si se pasa, la etiqueta se puede pulsar y se comporta como un botón. */
  onClick?: () => void
  /** Clases de Tailwind extra. */
  className?: string
}

// Todas las clases salen de los tokens del componente (badge.* en tokens/tokens.json).
const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-badge-background-neutral text-badge-text-neutral',
  info: 'bg-badge-background-info text-badge-text-info',
  success: 'bg-badge-background-success text-badge-text-success',
  warning: 'bg-badge-background-warning text-badge-text-warning',
  danger: 'bg-badge-background-danger text-badge-text-danger',
}

// Mínimo 4px (space.xs) arriba y abajo para que se pueda pulsar con comodidad.
const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-badge-gap-sm px-badge-padding-x-sm py-badge-padding-y-sm text-badge-typography-sm',
  md: 'gap-badge-gap-md px-badge-padding-x-md py-badge-padding-y-md text-badge-typography-md',
}

const iconSizes: Record<BadgeSize, number> = { sm: 14, md: 16 }

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  icon: IconComponent,
  onClick,
  className = '',
}: BadgeProps) {
  const classes = [
    'inline-flex items-center rounded-badge-radius',
    variantClasses[variant],
    sizeClasses[size],
    onClick
      ? 'cursor-pointer hover:underline focus-visible:outline-width-focus focus-visible:outline-offset-focus focus-visible:outline-badge-border-focus'
      : '',
    className,
  ].join(' ')

  const content = (
    <>
      {IconComponent && (
        <IconComponent size={iconSizes[size]} stroke={2} aria-hidden="true" />
      )}
      {children}
    </>
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    )
  }

  return <span className={classes}>{content}</span>
}
