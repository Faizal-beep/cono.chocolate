import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Soft, decelerating ease (expo-out flavour) — the calm, premium entrance curve
 * that gives the site its BlueYard-style restraint. Shared across all reveals.
 */
const EASE_SOFT = [0.16, 1, 0.3, 1] as const
const DUR_REVEAL = 1.1
const DUR_ITEM = 1.0

type RevealProps = {
  children: ReactNode
  /** Stagger delay (s) for sequential reveals within a group. */
  delay?: number
  /** Travel distance (px) for the upward slide. */
  y?: number
  className?: string
  as?: 'div' | 'li' | 'span' | 'figure' | 'section'
  once?: boolean
}

/**
 * Scroll-triggered fade + slight upward translate. Used everywhere for the
 * editorial "rise into view" feel. Under `prefers-reduced-motion` it renders a
 * plain element with no transform/opacity animation.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
  as = 'div',
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as]

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.4 : DUR_REVEAL,
        delay,
        ease: EASE_SOFT,
      },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '0px 0px -12% 0px' }}
    >
      {children}
    </MotionTag>
  )
}

/**
 * Stagger container — wrap a group and give children `RevealItem` to cascade
 * their entrances (products grid, experience list, etc.).
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.16,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  stagger?: number
  as?: 'div' | 'ul' | 'ol'
}) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
      }}
    >
      {children}
    </MotionTag>
  )
}

export function RevealItem({
  children,
  className,
  y = 36,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  y?: number
  as?: 'div' | 'li' | 'figure'
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0.4 : DUR_ITEM, ease: EASE_SOFT },
        },
      }}
    >
      {children}
    </MotionTag>
  )
}
