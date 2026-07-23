import type { InputHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  value: string
  onChange: (value: string) => void
  /** Monospace variant — good for hex colours, URLs, ids. */
  mono?: boolean
  /** Compact height. */
  small?: boolean
}

export function TextInput({ value, onChange, mono, small, className, type = 'text', ...props }: TextInputProps) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn('cpos-input', mono && 'cpos-input--mono', small && 'cpos-input--sm', className)}
      {...props}
    />
  )
}
