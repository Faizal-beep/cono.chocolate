import Eyebrow from '@/components/Eyebrow'
import Button from '@/components/Button'
import Media from '@/components/Media'
import Reveal from '@/components/Reveal'
import { useSmoothScroll } from '@/lib/SmoothScroll'
import { useI18n } from '@/i18n/LanguageProvider'

/**
 * Full-bleed background composition: the "Slot 1" melanger image fills the whole
 * section; the copy is overlaid on the left over a left-weighted dark gradient
 * for contrast. Replaces the previous text + image-grid layout.
 */
export default function WhoWeAre() {
  const { scrollTo } = useSmoothScroll()
  const { t } = useI18n()

  return (
    <section
      id="who-we-are"
      aria-label={t.who.eyebrow}
      className="relative flex min-h-[88svh] w-full items-center overflow-hidden py-24 md:py-28 lg:py-32"
    >
      {/* Full-width background image */}
      <div className="absolute inset-0 -z-10">
        <Media
          name="choco-melanger.jpg"
          alt="Refining chocolate in the stone melanger"
          tone="deep"
          parallax
          parallaxAmount={8}
          cursorParallax
          cursorDepth={22}
          cursorTilt={2}
          rounded={false}
          className="h-full w-full"
          imgClassName="scale-105"
        />
        {/* Contrast treatment: strong on the left (under the text), easing to a
            light scrim on the right so the imagery still reads. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(11,9,7,0.95) 0%, rgba(11,9,7,0.86) 30%, rgba(11,9,7,0.55) 60%, rgba(11,9,7,0.3) 100%)',
          }}
        />
        {/* Mobile-only: the copy spans the full width on small screens, so add a
            gentle uniform floor to keep text crisp over the lighter right edge.
            Hidden on md+ where the text sits only over the dark left column. */}
        <div
          aria-hidden
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,9,7,0.35) 0%, rgba(11,9,7,0.22) 45%, rgba(11,9,7,0.45) 100%)',
          }}
        />
        {/* Gentle top + bottom fades so the section blends with its neighbours. */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-24"
          style={{ background: 'linear-gradient(180deg, var(--bg-base), transparent)' }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28"
          style={{ background: 'linear-gradient(0deg, var(--bg-base), transparent)' }}
        />
      </div>

      {/* Overlaid copy */}
      <div className="relative mx-auto w-full max-w-content px-6 md:px-10 lg:px-16">
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow>{t.who.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 whitespace-nowrap font-display text-[clamp(1.75rem,5.2vw,4rem)] font-extrabold uppercase leading-[0.95] tracking-tightest text-ink">
              {t.who.headingLines.map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-pretty text-lg text-ink/85">
              {t.who.p1}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-pretty text-ink/70">{t.who.p2}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <Button onClick={() => scrollTo('#products')}>{t.who.cta}</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
