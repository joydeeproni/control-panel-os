import { type PointerEvent as ReactPointerEvent, useRef } from 'react'
import { cn } from '../lib/cn'

export interface SliderProps {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  disabled?: boolean
  className?: string
  'aria-label'?: string
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const snap = (v: number, step: number, min: number) => min + Math.round((v - min) / step) * step

/** Ruler-style slider: a chunky track with tick marks, a filled range, and a
 * vertical bar thumb. Drag anywhere on the track, or focus + arrow keys. */
export function Slider({
  value, min = 0, max = 100, step = 1, onChange, disabled, className, ...rest
}: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const frac = clamp((value - min) / (max - min || 1), 0, 1)

  const set = (v: number) => onChange(clamp(snap(v, step, min), min, max))

  const fromClientX = (clientX: number) => {
    const el = trackRef.current
    if (!el) return value
    const r = el.getBoundingClientRect()
    return min + clamp((clientX - r.left) / r.width, 0, 1) * (max - min)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return
    e.currentTarget.setPointerCapture(e.pointerId)
    set(fromClientX(e.clientX))
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    set(fromClientX(e.clientX))
  }

  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-disabled={disabled || undefined}
      className={cn('cpos-slider', disabled && 'cpos-slider--disabled', className)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); set(value + step) }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); set(value - step) }
      }}
      {...rest}
    >
      <div
        ref={trackRef}
        className="cpos-slider__track"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
      >
        <span className="cpos-slider__fill" style={{ width: `${frac * 100}%` }} />
        <span className="cpos-slider__ticks" />
        <span className="cpos-slider__thumb" style={{ left: `${frac * 100}%` }} />
      </div>
    </div>
  )
}
