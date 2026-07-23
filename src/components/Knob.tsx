import { type PointerEvent as ReactPointerEvent, useRef } from 'react'
import { cn } from '../lib/cn'

const START = -135 // deg from top (0 = 12 o'clock); gap centred at the bottom
const SWEEP = 270
const RING = 17
const C = 20

const polar = (angle: number, r: number) => {
  const a = ((angle - 90) * Math.PI) / 180
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) }
}
const arc = (a0: number, a1: number, r = RING) => {
  const s = polar(a0, r)
  const e = polar(a1, r)
  const large = a1 - a0 > 180 ? 1 : 0
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`
}
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const snap = (v: number, step: number, min: number) => min + Math.round((v - min) / step) * step

export interface KnobProps {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  unit?: string
  size?: number
  showValue?: boolean
  className?: string
  'aria-label'?: string
}

/** Circular rotary knob: a face with a coloured progress arc and a rotating
 * indicator. Drag up/down, scroll, or focus + arrow keys to adjust. */
export function Knob({
  value, min = 0, max = 100, step = 1, onChange, unit = '', size = 46, showValue = true, className, ...rest
}: KnobProps) {
  const drag = useRef<{ startY: number; startVal: number } | null>(null)
  const frac = clamp((value - min) / (max - min || 1), 0, 1)
  const valAngle = START + SWEEP * frac
  const set = (v: number) => onChange(clamp(snap(v, step, min), min, max))

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startY: e.clientY, startVal: value }
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const dy = drag.current.startY - e.clientY
    set(drag.current.startVal + (dy / 180) * (max - min))
  }
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return (
    <div className="cpos-knob-wrap">
      {showValue && <span className="cpos-knob-value">{value}{unit}</span>}
      <div
        role="slider"
        tabIndex={0}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        className={cn('cpos-knob', className)}
        style={{ width: size, height: size }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onWheel={(e) => set(value + Math.sign(e.deltaY) * -step)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); set(value + step) }
          if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); set(value - step) }
        }}
        {...rest}
      >
        <svg viewBox="0 0 40 40" aria-hidden>
          <path d={arc(START, START + SWEEP)} fill="none" stroke="var(--cpos-muted)" strokeWidth={3} strokeLinecap="round" />
          <path d={arc(START, valAngle)} fill="none" stroke="var(--cpos-primary)" strokeWidth={3} strokeLinecap="round" />
          <circle cx={C} cy={C} r={11.5} fill="var(--cpos-card)" stroke="var(--cpos-border)" strokeWidth={1} />
          <line
            x1={polar(valAngle, 4).x} y1={polar(valAngle, 4).y}
            x2={polar(valAngle, 10).x} y2={polar(valAngle, 10).y}
            stroke="var(--cpos-primary)" strokeWidth={2} strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}
