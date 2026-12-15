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

// Todas las clases salen de los tokens del componente (badge.* en tokens/tokens.json),
// que se nombran como los semánticos. La variante danger usa el rol error.
const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-badge-background-neutral-subtle text-badge-text-neutral',
  info: 'bg-badge-background-info-subtle text-badge-text-info',
  success: 'bg-badge-background-success-subtle text-badge-text-success',
  warning: 'bg-badge-background-warning-subtle text-badge-text-warning',
  danger: 'bg-badge-background-error-subtle text-badge-text-error',
}

const iconClasses: Record<BadgeVariant, string> = {
  neutral: 'text-badge-icon-neutral',
  info: 'text-badge-icon-info',
  success: 'text-badge-icon-success',
  warning: 'text-badge-icon-warning',
  danger: 'text-badge-icon-error',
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
      ? 'cursor-pointer hover:underline focus-visible:outline-badge-border-width-focus focus-visible:outline-offset-badge-border-width-focus focus-visible:outline-badge-border-focus'
      : '',
    className,
  ].join(' ')

  const content = (
    <>
      {IconComponent && (
        <IconComponent size={iconSizes[size]} stroke={2} aria-hidden="true" className={iconClasses[variant]} />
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
