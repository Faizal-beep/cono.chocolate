import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type CommonProps = {
  children: ReactNode
  className?: string
  variant?: 'glass' | 'amber'
}

type ButtonAsLink = CommonProps & {
  href: string
  onClick?: never
  type?: never
  target?: string
  rel?: string
}

type ButtonAsButton = CommonProps & {
  href?: never
  onClick?: () => void
  type?: 'button' | 'submit'
  target?: never
  rel?: never
}

type ButtonProps = ButtonAsLink | ButtonAsButton

/**
 * Dark glassy rounded-rectangle button. Thin hairline border, soft inner glow +
 * drop shadow, mono uppercase label. On hover it lifts and the border brightens
 * to amber (per the PDF "LETS SEE MORE" / "MAKE RESERVATION" buttons).
 */
export default function Button(props: ButtonProps) {
  const { children, className = '', variant = 'glass' } = props
  const reduce = useReducedMotion()

  const base =
    'group relative inline-flex items-center justify-center gap-3 rounded-xl px-7 py-3.5 ' +
    'font-mono text-[0.72rem] uppercase tracking-widemono select-none ' +
    'transition-colors duration-300 ease-editorial focus-visible:outline-none'

  const skin =
    variant === 'amber'
      ? 'bg-amber text-base shadow-glass hover:bg-amber-soft'
      : 'bg-white/[0.04] text-ink shadow-glass border border-hairline hover:border-amber backdrop-blur-md'

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="relative z-10 translate-x-0 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
      >
        →
      </span>
      {/* soft inner glow that warms on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(247,242,236,0.12), 0 0 30px -6px rgba(201,138,60,0.55)',
        }}
      />
    </>
  )

  const motionProps = reduce
    ? {}
    : { whileHover: { y: -3 }, whileTap: { y: -1, scale: 0.99 } }

  if ('href' in props && props.href) {
    return (
      <motion.a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={`${base} ${skin} ${className}`}
        {...motionProps}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      className={`${base} ${skin} ${className}`}
      {...motionProps}
    >
      {content}
    </motion.button>
  )
}
