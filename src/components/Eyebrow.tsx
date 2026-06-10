import type { ReactNode } from 'react'

/**
 * Mono, uppercase, wide-tracked label with a short amber rule — the recurring
 * "WHO WE ARE / OUR PRODUCTS" kicker from the PDF.
 */
export default function Eyebrow({
  children,
  className = '',
  rule = true,
}: {
  children: ReactNode
  className?: string
  rule?: boolean
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-widemono text-amber',
        className,
      ].join(' ')}
    >
      {rule && <span aria-hidden className="h-px w-8 bg-amber/70" />}
      {children}
    </span>
  )
}
