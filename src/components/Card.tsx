import type { HTMLAttributes, ReactNode } from 'react'
import type { Icon } from '@tabler/icons-react'

export type CardVariant = 'outlined' | 'elevated'

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Título de la tarjeta. */
  title?: ReactNode
  /** Texto corto debajo del título. */
  description?: ReactNode
  /** Icono de Tabler opcional junto al título. */
  icon?: Icon
  /** Contenido de la parte de abajo, por ejemplo botones. */
  footer?: ReactNode
  /** Estilo de la tarjeta: con borde (`outlined`) o con sombra (`elevated`). Por defecto, `outlined`. */
  variant?: CardVariant
}

// Todas las clases salen de los tokens del componente (card.* en tokens/tokens.json).
const variantClasses: Record<CardVariant, string> = {
  outlined: 'border-card-border-width-default border-card-border-neutral',
  elevated: 'shadow-card-elevation',
}

export function Card({
  title,
  description,
  icon: IconComponent,
  footer,
  variant = 'outlined',
  className = '',
  children,
  ...rest
}: CardProps) {
  const hasHeader = title || description || IconComponent

  return (
    <div
      className={[
        'flex flex-col gap-card-gap rounded-card-radius bg-card-background-neutral p-card-padding text-card-text-neutral',
        variantClasses[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {hasHeader && (
        <div className="flex items-start gap-card-header-gap">
          {IconComponent && (
            <span className="flex shrink-0 items-center justify-center rounded-card-icon-box-radius bg-card-background-brand-subtle p-card-icon-box-padding text-card-icon-brand">
              <IconComponent size={24} aria-hidden="true" />
            </span>
          )}
          <div className="flex flex-col gap-card-header-text-gap">
            {title && <h3 className="text-card-title-typography">{title}</h3>}
            {description && <p className="text-card-typography text-card-text-neutral-subtle">{description}</p>}
          </div>
        </div>
      )}
      {children && <div className="text-card-typography">{children}</div>}
      {footer && (
        <div className="flex items-center gap-card-footer-gap border-t-card-border-width-default border-card-border-neutral pt-card-footer-padding-top">
          {footer}
        </div>
      )}
    </div>
  )
}
