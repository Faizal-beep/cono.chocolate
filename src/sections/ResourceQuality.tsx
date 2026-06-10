import Section from '@/components/Section'
import Eyebrow from '@/components/Eyebrow'
import Media from '@/components/Media'
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal'
import { useI18n } from '@/i18n/LanguageProvider'

// Visual data only; titles + bodies come from i18n, matched by index.
const PILLARS = [
  { no: '01', asset: 'rq-pillar-01.jpg', alt: 'Cocoa farmer in the Menoreh hills' },
  { no: '02', asset: 'rq-pillar-02.jpg', alt: 'Hand-sorting cocoa beans' },
  { no: '03', asset: 'rq-pillar-03.jpg', alt: 'Moulding chocolate bars' },
  { no: '04', asset: 'rq-pillar-04.jpg', alt: 'Quality control and hygienic production' },
]

export default function ResourceQuality() {
  const { t } = useI18n()
  return (
    <Section
      id="resource-quality"
      aria-label={t.resource.eyebrow}
      className="relative overflow-hidden"
    >
      <div className="relative">
        {/* Intro — image left / text right (alternates against Who We Are) */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal as="figure" className="order-2 lg:order-1">
            <Media
              name="plantation-menoreh.jpg"
              alt="Local cocoa farmer in the Menoreh hills"
              tone="bean"
              parallax
              cursorParallax
              className="aspect-[5/4] w-full"
            />
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <Eyebrow>{t.resource.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[1] tracking-tightest text-ink sm:text-5xl">
                {t.resource.headingA} <span className="text-amber">&amp;</span>{' '}
                {t.resource.headingB}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-pretty text-lg text-ink-muted">
                {t.resource.lead}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal storytelling strip of quality pillars */}
        <RevealGroup
          className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {PILLARS.map((p, i) => (
            <RevealItem
              key={p.no}
              className="group relative isolate flex min-h-[240px] flex-col justify-end gap-3 overflow-hidden p-7"
            >
              {/* Background photo */}
              <div className="absolute inset-0 -z-20">
                <Media
                  name={p.asset}
                  alt={p.alt}
                  rounded={false}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
              </div>
              {/* Legibility overlay: lighter at top, dark toward the text */}
              <div
                aria-hidden
                className="absolute inset-0 -z-10"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,9,7,0.18) 0%, rgba(11,9,7,0.42) 35%, rgba(11,9,7,0.82) 62%, rgba(11,9,7,0.96) 82%, rgba(11,9,7,1) 100%)',
                }}
              />
              <span className="font-mono text-[0.62rem] tracking-widemono text-amber">
                {p.no}
              </span>
              <h3 className="font-serif text-xl text-ink">
                {t.resource.pillars[i].title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-ink/85">
                {t.resource.pillars[i].body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Secondary cinematic row — ingredient + production close-ups */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Reveal as="figure" className="md:col-span-2">
            <Media
              name="rq-farmer-harvest.jpg"
              alt="Cocoa farmer harvesting pods in the Menoreh hills"
              tone="amber"
              parallax
              cursorParallax
              className="aspect-[16/9] w-full"
            />
          </Reveal>
          <Reveal as="figure" delay={0.1}>
            <Media
              name="rq-tempering.jpg"
              alt="Tempering chocolate by hand"
              tone="cocoa"
              parallax
              cursorParallax
              className="aspect-square w-full md:aspect-auto md:h-full"
            />
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
