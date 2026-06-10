import { useRef, useState, type CSSProperties, type RefObject } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { usePointerParallax } from '@/lib/PointerParallax'

type MediaProps = {
  /**
   * Asset filename living in /public/assets/ (e.g. "hero-melted-chocolate.jpg").
   * If the file is absent, an on-brand cocoa-tone placeholder renders instead,
   * captioned with this exact name so you know what to drop in. See
   * /public/assets/README.md for the full list.
   */
  name: string
  alt: string
  className?: string
  imgClassName?: string
  /** Decorative gradient seed so adjacent placeholders look distinct. */
  tone?: 'cocoa' | 'amber' | 'deep' | 'bean'
  /** Lazy-load below-the-fold imagery (default true). */
  eager?: boolean
  /** Optional short label for the placeholder (defaults to a tidy name). */
  label?: string
  rounded?: boolean
  /**
   * Feather the image edges with a gradient mask so the photo dissolves softly
   * into the page background instead of reading as a hard-edged rectangle.
   * `feather` is the fade depth as a % of each edge (default 7).
   */
  blend?: boolean
  feather?: number
  /**
   * Custom CSS mask-image (e.g. a radial gradient) applied to the frame so the
   * photo dissolves into the page background in a bespoke shape. Overrides
   * `blend`. Use for "floating subject in black" hero compositions.
   */
  maskImage?: string
  /**
   * Vertical scroll parallax: the photo drifts inside its (clipped) frame as it
   * passes through the viewport. `parallaxAmount` is the drift as a % of the
   * oversized image (keep small, default 6).
   */
  parallax?: boolean
  parallaxAmount?: number
  /**
   * Cursor-driven perspective parallax: a gentle camera tilt — the photo
   * translates and rotates a little toward the pointer, eased with inertia.
   * `cursorDepth` is the max translate (px) and `cursorTilt` the max rotation
   * (deg) at the viewport edges. Disabled under reduced motion / touch.
   */
  cursorParallax?: boolean
  cursorDepth?: number
  cursorTilt?: number
}

const TONES: Record<NonNullable<MediaProps['tone']>, string> = {
  cocoa:
    'radial-gradient(120% 120% at 25% 15%, #4a2c1a 0%, #2b1a12 45%, #14100c 100%)',
  amber:
    'radial-gradient(120% 120% at 70% 20%, #6b3f23 0%, #3a2415 50%, #120e0a 100%)',
  deep: 'radial-gradient(120% 120% at 30% 80%, #2b1a12 0%, #14100c 55%, #0b0907 100%)',
  bean: 'radial-gradient(120% 120% at 80% 30%, #5a3520 0%, #2b1a12 50%, #0d0a08 100%)',
}

/**
 * Animated image: combines vertical scroll drift with cursor-driven perspective.
 *
 * Two nested, GPU-transformed layers (so the transforms never conflict):
 *  - outer = cursor translate + subtle 3D tilt (perspective set on the parent)
 *  - inner = scroll drift
 * The layer is oversized (inset -15%) and clipped by the parent, so neither the
 * drift, the translate, nor the tilt ever reveals an edge or shifts layout.
 */
function SceneImage({
  containerRef,
  src,
  alt,
  eager,
  imgClassName,
  scrollAmount,
  cursorDepth,
  cursorTilt,
  onError,
}: {
  containerRef: RefObject<HTMLDivElement>
  src: string
  alt: string
  eager: boolean
  imgClassName: string
  scrollAmount: number
  cursorDepth: number
  cursorTilt: number
  onError: () => void
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const sy = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${scrollAmount}%`, `${scrollAmount}%`],
  )

  const { x, y } = usePointerParallax()
  const cx = useTransform(x, (v) => v * cursorDepth)
  const cy = useTransform(y, (v) => v * cursorDepth)
  const rotateY = useTransform(x, (v) => v * cursorTilt)
  const rotateX = useTransform(y, (v) => -v * cursorTilt)

  return (
    <motion.div
      style={{ x: cx, y: cy, rotateX, rotateY, transformOrigin: 'center' }}
      className="absolute inset-[-15%]"
    >
      <motion.div style={{ y: sy }} className="absolute inset-0">
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={onError}
          className={['h-full w-full object-cover', imgClassName].join(' ')}
        />
      </motion.div>
    </motion.div>
  )
}

/**
 * Image with graceful placeholder fallback.
 *
 * SWAP-IN: drop the real photo at /public/assets/<name> and it appears
 * automatically — no code change required.
 */
export default function Media({
  name,
  alt,
  className = '',
  imgClassName = '',
  tone = 'cocoa',
  eager = false,
  label,
  rounded = true,
  blend = false,
  feather = 7,
  maskImage,
  parallax = false,
  parallaxAmount = 6,
  cursorParallax = false,
  cursorDepth = 18,
  cursorTilt = 1.6,
}: MediaProps) {
  const [failed, setFailed] = useState(false)
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const useScrollPx = parallax && !reduce
  const useCursor = cursorParallax && !reduce
  const animate = useScrollPx || useCursor
  const pretty = label ?? name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]/g, ' ')

  // Soft edge-feather: intersect a horizontal + vertical gradient so all four
  // edges fade to transparent, letting the photo melt into the background.
  const f = Math.min(Math.max(feather, 0), 49)
  const featherMask = `linear-gradient(to right, transparent 0%, #000 ${f}%, #000 ${100 - f}%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 ${f}%, #000 ${100 - f}%, transparent 100%)`
  const masked = blend || !!maskImage
  const maskCss: CSSProperties = maskImage
    ? // Intersect compositing so multi-layer masks (e.g. radial vignette +
      // vertical fade) multiply — only where ALL layers are opaque stays visible.
      ({
        WebkitMaskImage: maskImage,
        maskImage,
        WebkitMaskComposite: 'source-in',
        maskComposite: 'intersect',
      } as CSSProperties)
    : blend
      ? ({
          WebkitMaskImage: featherMask,
          maskImage: featherMask,
          WebkitMaskComposite: 'source-in',
          maskComposite: 'intersect',
        } as CSSProperties)
      : {}
  const rootStyle: CSSProperties = {
    ...maskCss,
    // Perspective enables the subtle 3D camera tilt on the inner layer.
    ...(useCursor ? { perspective: '1200px' } : {}),
  }

  return (
    <div
      ref={containerRef}
      style={rootStyle}
      className={[
        'relative isolate overflow-hidden',
        masked ? '' : 'bg-elevated',
        rounded && !masked ? 'rounded-2xl' : '',
        className,
      ].join(' ')}
    >
      {!failed &&
        (animate ? (
          <SceneImage
            containerRef={containerRef}
            src={`/assets/${name}`}
            alt={alt}
            eager={eager}
            imgClassName={imgClassName}
            scrollAmount={useScrollPx ? parallaxAmount : 0}
            cursorDepth={useCursor ? cursorDepth : 0}
            cursorTilt={useCursor ? cursorTilt : 0}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            src={`/assets/${name}`}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className={['h-full w-full object-cover', imgClassName].join(' ')}
          />
        ))}

      {failed && (
        // ---- Placeholder (cinematic cocoa gradient + filename caption) ----
        // Remove-on-swap: this branch only shows until the real asset exists.
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center"
          style={{ background: TONES[tone] }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(247,242,236,0.9) 1px, transparent 1px)',
              backgroundSize: '7px 7px',
            }}
          />
          <span className="font-mono text-[0.62rem] uppercase tracking-widemono text-amber/80">
            asset placeholder
          </span>
          <span className="max-w-[18ch] font-serif text-base leading-tight text-ink/85 capitalize">
            {pretty}
          </span>
          <span className="font-mono text-[0.6rem] tracking-wider text-ink-muted">
            /assets/{name}
          </span>
        </div>
      )}
    </div>
  )
}
