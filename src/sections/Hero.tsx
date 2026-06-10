import { motion, useReducedMotion } from 'framer-motion'
import Media from '@/components/Media'
import Button from '@/components/Button'
import { useSmoothScroll } from '@/lib/SmoothScroll'
import { useI18n } from '@/i18n/LanguageProvider'

export default function Hero() {
  const reduce = useReducedMotion()
  const { scrollTo } = useSmoothScroll()
  const { t } = useI18n()

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  }
  const line = {
    hidden: { opacity: 0, y: reduce ? 0 : 40, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="hero"
      aria-label="Cono Chocolate — cover"
      className="relative flex min-h-[100svh] flex-col justify-start overflow-hidden pt-[22svh] md:justify-center md:pt-0"
    >
      {/* Sole hero background: a single full-bleed cinematic image (already
          vignetted into black) with a gradient overlay purely for text
          contrast. Drifts subtly with scroll + cursor for depth. */}
      <div className="absolute inset-0 -z-10">
        <Media
          name="hero-bg.jpg"
          alt="Cocoa beans roasting in a drum roaster"
          tone="deep"
          eager
          rounded={false}
          parallax
          parallaxAmount={6}
          cursorParallax
          cursorDepth={20}
          cursorTilt={1.6}
          className="h-full w-full"
        />
        {/* Readability gradient: darker on the left (under the headline) and at
            the bottom, with a soft vignette — image stays the atmosphere. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(11,9,7,0.9) 0%, rgba(11,9,7,0.55) 38%, rgba(11,9,7,0.2) 68%, rgba(11,9,7,0.12) 100%), radial-gradient(125% 95% at 50% 28%, transparent 42%, rgba(11,9,7,0.5) 100%), linear-gradient(0deg, var(--bg-base) 0%, rgba(11,9,7,0.25) 20%, transparent 44%)',
          }}
        />
      </div>

      {/* Center content */}
      <div className="mx-auto w-full max-w-content px-6 md:px-10 lg:px-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          <motion.p
            variants={line}
            className="mb-6 font-mono text-[0.72rem] uppercase tracking-widemono text-amber"
          >
            {t.hero.eyebrow}
          </motion.p>

          <h1 className="font-display text-[clamp(1.75rem,6vw,3.5rem)] font-black leading-[0.98] tracking-tightest text-ink">
            {t.hero.titleLines.map((l, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span variants={line} className="block">
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting statement — lighter Inter, set ~20% below the heading
              size, slightly muted, for clear hierarchy against the display H1. */}
          <motion.p
            variants={line}
            className="mt-4 whitespace-nowrap font-display text-[clamp(0.95rem,3.4vw,1.27rem)] font-normal leading-[1.3] tracking-tight text-ink/80"
          >
            {t.hero.subheading}
          </motion.p>

          {/* Primary + secondary CTAs, set within the hierarchy beneath the
              headline so they sit in the primary viewing area. */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.3 : 0.8, delay: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex w-full flex-col gap-3 sm:mt-12 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button variant="amber" onClick={() => scrollTo('#products')}>
              {t.hero.ctaPrimary}
            </Button>
            <Button onClick={() => scrollTo('#experience')}>
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo('#who-we-are')}
        aria-label={t.hero.scroll}
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[0.58rem] uppercase tracking-widemono text-ink-muted transition-colors group-hover:text-amber">
          {t.hero.scroll}
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-hairline p-1">
          <span className="h-2 w-px animate-scroll-cue bg-amber" />
        </span>
      </button>
    </section>
  )
}
