import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/** Root control-panel surface. Adds the `cpos` class so tokens + fonts apply. */
export function Panel({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('cpos', 'cpos-panel', className)} {...props}>
      {children}
    </div>
  )
}

/** Scrollable stack of sections, auto-divided by hairlines. */
export function PanelBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('cpos-panel__body', className)} {...props} />
}

/** Sticky-feeling footer region (e.g. a primary action). */
export function PanelFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('cpos-panel__footer', className)} {...props} />
}

/** A titled section within the panel. */
export function PanelSection({
  title, className, children, ...props
}: HTMLAttributes<HTMLElement> & { title?: ReactNode }) {
  return (
    <section className={cn('cpos-section', className)} {...props}>
      {title != null && <h2 className="cpos-section__title">{title}</h2>}
      {children}
    </section>
  )
}

/** A label + control row. Pass a `value` to show a right-aligned readout. */
export function PanelField({
  label, value, className, children, ...props
}: HTMLAttributes<HTMLDivElement> & { label?: ReactNode; value?: ReactNode }) {
  return (
    <div className={cn('cpos-field', className)} {...props}>
      {label != null && <span className="cpos-label">{label}</span>}
      {value != null && <span className="cpos-value">{value}</span>}
      {children}
    </div>
  )
}
