import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'secondary'
export type ButtonSize = 'default' | 'sm'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: boolean
}

export function Button({
  variant = 'primary', size = 'default', icon = false, className, type = 'button', ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'cpos-btn',
        `cpos-btn--${variant}`,
        size === 'sm' && 'cpos-btn--sm',
        icon && 'cpos-btn--icon',
        className,
      )}
      {...props}
    />
  )
}
