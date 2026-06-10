import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  children: ReactNode
  className?: string
  /** Constrain inner content to the 1280px editorial measure. */
  contained?: boolean
  /** Use min-height: 100svh for cinematic full-height sections. */
  fullHeight?: boolean
  'aria-label'?: string
}

/**
 * Shared section wrapper. Handles the scroll anchor, vertical rhythm and the
 * optional 1280px content container with comfortable gutters.
 */
export default function Section({
  id,
  children,
  className = '',
  contained = true,
  fullHeight = false,
  'aria-label': ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={[
        'relative w-full',
        fullHeight ? 'min-h-[100svh] flex flex-col justify-center' : 'py-24 md:py-32 lg:py-40',
        className,
      ].join(' ')}
    >
      {contained ? (
        <div className="mx-auto w-full max-w-content px-6 md:px-10 lg:px-16">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  )
}
