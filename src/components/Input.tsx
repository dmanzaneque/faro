import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import type { Icon } from '@tabler/icons-react'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Texto que aparece encima del campo. */
  label?: string
  /** Texto de ayuda que aparece debajo del campo. */
  hint?: string
  /** Mensaje de error. Si lo hay, el campo se marca en rojo y sustituye a la ayuda. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda. */
  icon?: Icon
  /** Tamaño del campo. Por defecto, `md`. */
  size?: InputSize
}

// Todas las clases salen de los tokens del componente (input.* en tokens/tokens.json).
// El alto sale del relleno de arriba y abajo más el interlineado del texto.
const sizeClasses: Record<InputSize, string> = {
  sm: 'py-input-padding-y-sm',
  md: 'py-input-padding-y-md',
  lg: 'py-input-padding-y-lg',
}

export function Input({
  label,
  hint,
  error,
  icon: IconComponent,
  size = 'md',
  id,
  className = '',
  ...rest
}: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`
  const message = error ?? hint

  return (
    <div className={['flex flex-col gap-input-gap', className].join(' ')}>
      {label && (
        <label htmlFor={inputId} className="text-input-label-typography text-input-text-neutral">
          {label}
        </label>
      )}
      <div className="relative">
        {IconComponent && (
          <IconComponent
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-input-icon-offset -translate-y-1/2 text-input-icon-neutral-subtle"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={[
            'w-full border-input-border-width-default rounded-input-radius bg-input-background-neutral px-input-padding-x text-input-typography text-input-text-neutral placeholder:text-input-text-neutral-subtle',
            'focus:outline-input-border-width-focus',
            'disabled:cursor-not-allowed disabled:bg-input-background-neutral-disabled disabled:text-input-text-neutral-disabled',
            error
              ? 'border-input-border-error focus:outline-input-border-error'
              : 'border-input-border-neutral-strong focus:outline-input-border-focus',
            IconComponent ? 'pl-input-padding-icon' : '',
            sizeClasses[size],
          ].join(' ')}
          {...rest}
        />
      </div>
      {message && (
        <p
          id={messageId}
          className={['text-input-message-typography', error ? 'text-input-text-error' : 'text-input-text-neutral-subtle'].join(' ')}
        >
          {message}
        </p>
      )}
    </div>
  )
}
