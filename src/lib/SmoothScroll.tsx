import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react'
import Lenis from 'lenis'

type ScrollTo = (target: string | HTMLElement, opts?: { offset?: number }) => void

const SmoothScrollContext = createContext<{ scrollTo: ScrollTo }>({
  scrollTo: () => {},
})

/**
 * Provides site-wide Lenis smooth scrolling and a `scrollTo` helper used by the
 * nav for anchored, eased section jumps. Honors `prefers-reduced-motion`:
 * when reduced, Lenis is never instantiated and scrollTo falls back to a
 * native instant jump.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const lenis = new Lenis({
      // Slightly lower lerp = a touch more glide / inertia for a refined,
      // BlueYard-style scroll feel without drifting into sluggishness.
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback<ScrollTo>((target, opts) => {
    const offset = opts?.offset ?? -8
    const el =
      typeof target === 'string'
        ? (document.querySelector(target) as HTMLElement | null)
        : target
    if (!el) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset, duration: 1.4 })
    } else {
      // Reduced motion / Lenis unavailable: instant native jump
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
  }, [])

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
