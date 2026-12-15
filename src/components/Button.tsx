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

// Todas las clases salen de los tokens del componente (button.* en tokens/tokens.json).
// Todas las variantes llevan borde, transparente si no se ve, para que midan lo mismo.
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-button-background-primary text-button-text-primary hover:bg-button-background-primary-hover active:bg-button-background-primary-pressed',
  secondary:
    'border-button-border-secondary bg-button-background-secondary text-button-text-secondary hover:bg-button-background-secondary-hover active:bg-button-background-secondary-pressed',
  ghost:
    'border-transparent bg-transparent text-button-text-ghost hover:bg-button-background-ghost-hover active:bg-button-background-ghost-pressed',
  danger:
    'border-transparent bg-button-background-danger text-button-text-danger hover:bg-button-background-danger-hover active:bg-button-background-danger-pressed',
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

  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center border-width-default rounded-button-radius transition-colors',
        'focus-visible:outline-width-focus focus-visible:outline-offset-focus focus-visible:outline-button-border-focus',
        'disabled:pointer-events-none disabled:border-transparent disabled:bg-button-background-disabled disabled:text-button-text-disabled',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {IconLeft && <IconLeft size={iconSizes[size]} stroke={2} aria-hidden="true" />}
      {children}
      {RightIcon && <RightIcon size={iconSizes[size]} stroke={2} aria-hidden="true" />}
    </button>
  )
}
