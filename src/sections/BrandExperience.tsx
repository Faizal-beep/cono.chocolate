import Eyebrow from '@/components/Eyebrow'
import Button from '@/components/Button'
import Media from '@/components/Media'
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal'
import { useI18n } from '@/i18n/LanguageProvider'

const EXP_NOS = ['01', '02', '03', '04', '05']

// SWAP-IN: reservation goes to WhatsApp. Confirm number/handle.
const RESERVATION_WA = 'https://wa.me/6285161097971?text=Hello%20Cono%20Chocolate%2C%20I%27d%20like%20to%20make%20a%20reservation.'

export default function BrandExperience() {
  const { t } = useI18n()
  return (
    <section
      id="experience"
      aria-label={t.experience.eyebrow}
      className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40"
    >
      {/* Full-section background image (immersive, with parallax). */}
      <div className="absolute inset-0 -z-10">
        <Media
          name="experience-menoreh-hill.jpg"
          alt="Roasting cocoa beans during the chocolate-making experience"
          tone="bean"
          rounded={false}
          parallax
          cursorParallax
          cursorDepth={16}
          className="h-full w-full"
        />
        {/* Contrast treatment: keeps all text readable while letting the image
            stay clearly visible (no excessive darkening). */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,9,7,0.42) 0%, rgba(11,9,7,0.12) 55%, rgba(11,9,7,0.05) 100%), linear-gradient(180deg, rgba(11,9,7,0.6) 0%, rgba(11,9,7,0.72) 60%, rgba(11,9,7,0.85) 100%)',
          }}
        />
        {/* Seam fades so the section blends into its dark neighbours. */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-24"
          style={{ background: 'linear-gradient(180deg, var(--bg-base), transparent)' }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24"
          style={{ background: 'linear-gradient(0deg, var(--bg-base), transparent)' }}
        />
      </div>

      {/* Content (overlaid) */}
      <div className="relative mx-auto w-full max-w-content px-6 md:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — narrative + pull-quote + CTA */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{t.experience.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tightest text-ink sm:text-5xl">
                {t.experience.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <blockquote className="mt-10 border-l border-amber/50 pl-6">
                <p className="font-serif text-xl italic leading-snug text-cream/90 sm:text-2xl">
                  {t.experience.quote}
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10">
                <Button href={RESERVATION_WA} target="_blank" rel="noopener noreferrer">
                  {t.experience.cta}
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right — the five experiences */}
          <div className="lg:col-span-7">
            <RevealGroup as="ul" className="flex flex-col" stagger={0.1}>
              {t.experience.items.map((x, i) => (
                <RevealItem
                  as="li"
                  key={EXP_NOS[i]}
                  className="group grid grid-cols-[auto_1fr] items-center gap-6 border-b border-hairline py-7 transition-colors duration-500 first:border-t hover:bg-base/40"
                >
                  <span className="font-mono text-sm tracking-widemono text-amber">
                    {EXP_NOS[i]}
                  </span>
                  <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-8">
                    <h3 className="font-serif text-2xl text-ink transition-transform duration-500 ease-editorial group-hover:translate-x-2 sm:text-3xl">
                      {x.title}
                    </h3>
                    <p className="max-w-xs text-pretty text-sm text-ink/75 md:text-right">
                      {x.body}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
