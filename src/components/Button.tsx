import type { ButtonHTMLAttributes } from 'react'
import type { Icon } from '@tabler/icons-react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * El icono puede ir a la izquierda o a la derecha, pero nunca en los dos lados
 * a la vez: si se intenta pasar `iconLeft` e `iconRight` juntos, TypeScript da error.
 */
type ButtonIconProps =
  | {
      /** Icono de Tabler a la izquierda del texto, por ejemplo `IconPlus`. */
      iconLeft?: Icon
      iconRight?: never
    }
  | {
      iconLeft?: never
      /** Icono de Tabler a la derecha del texto, por ejemplo `IconArrowRight`. */
      iconRight?: Icon
    }

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonIconProps & {
    /** Estilo del botón. Por defecto, `primary`. */
    variant?: ButtonVariant
    /** Tamaño del botón. Por defecto, `md`. */
    size?: ButtonSize
    /** Si es `true`, el botón ocupa todo el ancho disponible. */
    fullWidth?: boolean
  }

// Todas las clases salen de los tokens del componente (button.* en tokens/tokens.json),
// que se nombran como los semánticos: el rol (brand, neutral, error) dice qué significa cada variante.
// Todas las variantes llevan borde, transparente si no se ve, para que midan lo mismo.
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-button-background-brand text-button-text-brand-inverted hover:bg-button-background-brand-hover active:bg-button-background-brand-pressed',
  secondary:
    'border-button-border-neutral-strong bg-button-background-neutral text-button-text-neutral hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed',
  ghost:
    'border-transparent bg-transparent text-button-text-brand hover:bg-button-background-brand-subtle-hover active:bg-button-background-brand-subtle-pressed',
  danger:
    'border-transparent bg-button-background-error text-button-text-error-inverted hover:bg-button-background-error-hover active:bg-button-background-error-pressed',
}

// Color del icono de cada variante. Si el botón está desactivado, el icono también.
const iconClasses: Record<ButtonVariant, string> = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-brand',
  danger: 'text-button-icon-error-inverted',
}

// El alto sale del relleno de arriba y abajo más el interlineado del texto.
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'gap-button-gap-sm px-button-padding-x-sm py-button-padding-y-sm text-button-typography-sm',
  md: 'gap-button-gap-md px-button-padding-x-md py-button-padding-y-md text-button-typography-md',
  lg: 'gap-button-gap-lg px-button-padding-x-lg py-button-padding-y-lg text-button-typography-lg',
}

const iconSizes: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 }

export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft: IconLeft,
  iconRight: IconRight,
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  // Por si alguien salta la comprobación de TypeScript (por ejemplo, desde los
  // controles de Storybook): si llegan los dos iconos, solo se pinta el izquierdo.
  if (IconLeft && IconRight && import.meta.env.DEV) {
    console.warn('Button: usa iconLeft o iconRight, pero no los dos a la vez. Se muestra solo iconLeft.')
  }
  const RightIcon = IconLeft ? undefined : IconRight
  const iconClass = `${iconClasses[variant]} group-disabled:text-button-icon-neutral-disabled`

  return (
    <button
      type={type}
      className={[
        'group inline-flex items-center justify-center border-button-border-width-default rounded-button-radius transition-colors',
        'focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-border-width-focus focus-visible:outline-button-border-focus',
        'disabled:pointer-events-none disabled:border-transparent disabled:bg-button-background-neutral-disabled disabled:text-button-text-neutral-disabled',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {IconLeft && <IconLeft size={iconSizes[size]} stroke={2} aria-hidden="true" className={iconClass} />}
      {children}
      {RightIcon && <RightIcon size={iconSizes[size]} stroke={2} aria-hidden="true" className={iconClass} />}
    </button>
  )
}
