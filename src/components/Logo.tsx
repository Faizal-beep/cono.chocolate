import { useEffect, useState, type ReactNode } from 'react'

/**
 * Hand-built fallback for the Cono cocoa-pod mark: two cupped hands cradling
 * a cocoa pod whose tip rises into a small flame (echoing the PDF emblem).
 * Only shown if no logo image is present at {@link LOGO_SOURCES}.
 */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Cono Chocolate emblem"
      className={className}
    >
      {/* flame */}
      <path
        d="M32 6c2.6 3.1 4 6 4 8.7 0 2.4-1.8 4.3-4 4.3s-4-1.9-4-4.3c0-1.4.5-2.7 1.4-4-.2 1.7.6 2.9 1.7 2.9 1 0 1.6-.8 1.6-2 0-2.2-1-4.6-.7-5.6Z"
        fill="var(--amber-soft)"
      />
      {/* cocoa pod */}
      <path
        d="M32 18c6 0 10 6.4 10 14.5S38 49 32 49s-10-8.4-10-16.5S26 18 32 18Z"
        fill="var(--cocoa-700)"
        stroke="var(--amber)"
        strokeWidth="1.6"
      />
      <path
        d="M32 19.5v28M27 21c-1.4 4-1.4 18 0 24M37 21c1.4 4 1.4 18 0 24"
        stroke="var(--amber)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* two cupped hands */}
      <path
        d="M10 40c4 0 7 2 10 6 3.2 4.2 7 6.4 12 6.4s8.8-2.2 12-6.4c3-4 6-6 10-6"
        stroke="var(--cream)"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 44c3 .4 5.4 1.8 7.4 4.2M52 44c-3 .4-5.4 1.8-7.4 4.2"
        stroke="var(--cream)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

/**
 * SWAP-IN: your brand logo file.
 * Drop a transparent PNG/SVG at one of these paths (first that loads wins) and
 * it replaces the built-in mark automatically. Light/white artwork reads best on
 * the dark header. Any surrounding transparent padding is trimmed automatically
 * (see {@link measureTrim}), so the logo fills its slot regardless of canvas size.
 */
const LOGO_SOURCES = ['/assets/logo.svg', '/assets/logo.png']

type Trim = { aspect: number; left: number; top: number; cw: number; ch: number }

/**
 * Measures the tight bounding box of an image's non-transparent pixels (on a
 * downscaled canvas for speed) and returns it as fractions of the full image,
 * plus the content's own aspect ratio. On any failure (e.g. a cross-origin
 * image that taints the canvas) it returns a "no-trim" box covering the whole
 * image, so the logo still renders.
 */
function measureTrim(img: HTMLImageElement): Trim {
  const full: Trim = {
    aspect: img.naturalWidth / img.naturalHeight,
    left: 0,
    top: 0,
    cw: 1,
    ch: 1,
  }
  const SW = 600
  const SH = Math.max(1, Math.round((SW * img.naturalHeight) / img.naturalWidth))
  const canvas = document.createElement('canvas')
  canvas.width = SW
  canvas.height = SH
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return full
  ctx.drawImage(img, 0, 0, SW, SH)
  let data: Uint8ClampedArray
  try {
    data = ctx.getImageData(0, 0, SW, SH).data
  } catch {
    return full // canvas tainted (cross-origin) — render untrimmed
  }
  let minX = SW
  let minY = SH
  let maxX = -1
  let maxY = -1
  for (let y = 0; y < SH; y++) {
    for (let x = 0; x < SW; x++) {
      if (data[(y * SW + x) * 4 + 3] > 16) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  if (maxX < 0) return full // fully transparent
  const cw = (maxX + 1 - minX) / SW
  const ch = (maxY + 1 - minY) / SH
  return {
    aspect: (cw * img.naturalWidth) / (ch * img.naturalHeight),
    left: minX / SW,
    top: minY / SH,
    cw,
    ch,
  }
}

/**
 * Renders the brand logo image, padding-trimmed to a target pixel height. The
 * trimmed content is drawn via a precisely positioned background so it fills the
 * slot edge-to-edge. While the image loads it reserves space (no layout shift)
 * and fades in. If every source 404s, `fallback` is rendered instead.
 */
export function BrandLogo({
  height,
  className = '',
  fallback,
}: {
  height: number
  className?: string
  fallback?: ReactNode
}) {
  const [idx, setIdx] = useState(0)
  const [trim, setTrim] = useState<Trim | null>(null)
  const [failed, setFailed] = useState(false)
  const src = LOGO_SOURCES[idx]

  useEffect(() => {
    if (failed) return
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (!cancelled) setTrim(measureTrim(img))
    }
    img.onerror = () => {
      if (cancelled) return
      if (idx < LOGO_SOURCES.length - 1) setIdx(idx + 1)
      else setFailed(true)
    }
    img.src = src
    return () => {
      cancelled = true
    }
  }, [src, idx, failed])

  if (failed) {
    return (
      <>
        {fallback ?? (
          <span style={{ height, width: height }} className="inline-block">
            <LogoMark className="h-full w-full" />
          </span>
        )}
      </>
    )
  }

  if (!trim) {
    // Reserve square space and stay invisible until measured.
    return <span aria-hidden style={{ height, width: height }} className={className} />
  }

  const boxW = height * trim.aspect
  const bgW = boxW / trim.cw
  const bgH = height / trim.ch

  return (
    <span
      role="img"
      aria-label="Cono Chocolate"
      className={['inline-block opacity-0', className].join(' ')}
      style={{
        height,
        width: boxW,
        backgroundImage: `url(${src})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: `${bgW}px ${bgH}px`,
        backgroundPosition: `${-trim.left * bgW}px ${-trim.top * bgH}px`,
        animationName: 'fadein',
        animationDuration: '.5s',
        animationTimingFunction: 'ease',
        animationFillMode: 'forwards',
      }}
    />
  )
}

/** Stacked mono PREMIUM / CHOCOLATE / ARTISAN tag (no wordmark). */
function MonoTag() {
  return (
    <span
      aria-hidden
      className="hidden flex-col gap-[2px] font-mono text-[0.55rem] uppercase leading-[1.25] tracking-widemono text-ink-muted sm:flex"
    >
      <span>Premium</span>
      <span>Chocolate</span>
      <span>Artisan</span>
    </span>
  )
}

/**
 * Header lockup: the brand logo image (auto-trimmed) beside the stacked mono
 * tagline. Falls back to the built-in SVG mark + "Cono" serif wordmark + mono
 * tag if no logo image is present.
 */
export default function Logo({
  className = '',
  size = 'sm',
  stacked = true,
}: {
  className?: string
  size?: 'sm' | 'lg'
  stacked?: boolean
}) {
  const height = size === 'lg' ? 72 : 48
  const wordSize = size === 'lg' ? 'text-4xl' : 'text-2xl'

  const builtInFallback = (
    <>
      <LogoMark className={size === 'lg' ? 'h-14 w-14' : 'h-10 w-10'} />
      <span className={`font-serif font-medium leading-none text-ink ${wordSize}`}>
        Cono
      </span>
    </>
  )

  return (
    <div className={['flex items-center gap-3', className].join(' ')}>
      <BrandLogo height={height} fallback={builtInFallback} />
      {stacked && <MonoTag />}
    </div>
  )
}
