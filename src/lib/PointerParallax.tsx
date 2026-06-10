import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'

/**
 * Cursor-driven perspective parallax — a gentle "camera looking into the scene"
 * effect (à la thorgal.com), NOT objects chasing the cursor.
 *
 * The provider tracks the pointer once at the top level and exposes a pair of
 * spring-smoothed, normalised MotionValues in roughly [-1, 1] (0,0 = centre).
 * Layers multiply these by a small depth (px) / tilt (deg) so they glide with
 * inertia instead of tracking the cursor 1:1.
 *
 * Disabled entirely under `prefers-reduced-motion` and on coarse/touch pointers
 * (no hover) — values simply stay at 0, so consumers render statically.
 */
const PointerContext = createContext<{
  x: MotionValue<number>
  y: MotionValue<number>
} | null>(null)

// Soft spring → easing + inertia (low stiffness = more glide / lag).
const SPRING = { stiffness: 55, damping: 16, mass: 0.7 }

export function PointerParallaxProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, SPRING)
  const y = useSpring(rawY, SPRING)

  useEffect(() => {
    if (reduce) return
    // Skip devices without a precise hover pointer (phones/tablets).
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none), (pointer: coarse)').matches
    ) {
      return
    }

    let frame = 0
    let nextX = 0
    let nextY = 0
    const apply = () => {
      frame = 0
      rawX.set(nextX)
      rawY.set(nextY)
    }
    const onMove = (e: PointerEvent) => {
      // Normalise to [-1, 1] around the viewport centre.
      nextX = (e.clientX / window.innerWidth - 0.5) * 2
      nextY = (e.clientY / window.innerHeight - 0.5) * 2
      if (!frame) frame = requestAnimationFrame(apply)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduce, rawX, rawY])

  return (
    <PointerContext.Provider value={{ x, y }}>
      {children}
    </PointerContext.Provider>
  )
}

/** Smoothed, normalised pointer position. Falls back to static 0 if no provider. */
export function usePointerParallax() {
  const ctx = useContext(PointerContext)
  // Hooks must run unconditionally; create inert fallbacks when no provider.
  const fallbackX = useMotionValue(0)
  const fallbackY = useMotionValue(0)
  return ctx ?? { x: fallbackX, y: fallbackY }
}

/**
 * Decorative depth layer — translates with the cursor at its own `depth` (px).
 * Use for non-essential visual elements (glows, accents). Different depths /
 * signs between layers create the multi-plane perspective. Never wrap text.
 */
export function ParallaxLayer({
  depth = 18,
  className = '',
  style,
  children,
}: {
  depth?: number
  className?: string
  style?: React.CSSProperties
  children?: ReactNode
}) {
  const reduce = useReducedMotion()
  const { x, y } = usePointerParallax()
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth)

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }
  return (
    <motion.div
      className={className}
      style={{ x: tx, y: ty, ...style }}
    >
      {children}
    </motion.div>
  )
}
