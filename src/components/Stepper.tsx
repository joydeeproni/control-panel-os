import { cn } from '../lib/cn'
import { Button } from './Button'

export interface StepperProps {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  /** Format the displayed value (e.g. v => `${v}s`). */
  format?: (value: number) => string
  className?: string
  'aria-label'?: string
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** −/value/+ numeric stepper. */
export function Stepper({
  value, min = -Infinity, max = Infinity, step = 1, onChange, format, className, ...rest
}: StepperProps) {
  return (
    <div className={cn('cpos-stepper', className)} {...rest}>
      <Button
        variant="outline" size="sm" icon aria-label="Decrease"
        disabled={value <= min}
        onClick={() => onChange(clamp(value - step, min, max))}
      >−</Button>
      <span className="cpos-stepper__value">{format ? format(value) : value}</span>
      <Button
        variant="outline" size="sm" icon aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange(clamp(value + step, min, max))}
      >+</Button>
    </div>
  )
}
