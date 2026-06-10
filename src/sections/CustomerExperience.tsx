import Section from '@/components/Section'
import Eyebrow from '@/components/Eyebrow'
import Media from '@/components/Media'
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal'
import { useI18n } from '@/i18n/LanguageProvider'

// Reviewer names are proper nouns — not translated. Quote + role come from i18n.
const TESTIMONIAL_NAMES = ['Anindya P.', 'Marcus L.', 'Sari & Dimas']

// Instagram-style grid — SWAP-IN: gram-1.jpg … gram-6.jpg
const GRID = [
  { asset: 'gram-1.jpg', tone: 'cocoa' as const, alt: 'Fresh cacao pods' },
  { asset: 'gram-2.jpg', tone: 'bean' as const, alt: 'Cocoa farmer in the Menoreh hills' },
  { asset: 'gram-3.jpg', tone: 'amber' as const, alt: 'Roasting cocoa beans' },
  { asset: 'gram-4.jpg', tone: 'deep' as const, alt: 'Turning the cocoa roaster by hand' },
  { asset: 'gram-5.jpg', tone: 'amber' as const, alt: 'Hands holding dried cocoa beans' },
  { asset: 'gram-6.jpg', tone: 'cocoa' as const, alt: 'Cono Choco Bites' },
]

function Stars() {
  return (
    <div aria-label="5 out of 5 stars" className="flex gap-1 text-amber">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  )
}

export default function CustomerExperience() {
  const { t } = useI18n()
  return (
    <Section id="customers" aria-label={t.customers.eyebrow}>
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>{t.customers.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tightest text-ink sm:text-5xl">
            {t.customers.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 font-serif text-xl italic text-cream/85">
            {t.customers.subtitle}
          </p>
        </Reveal>
      </div>

      {/* Testimonial cards */}
      <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.12}>
        {t.customers.testimonials.map((item, i) => (
          <RevealItem
            key={TESTIMONIAL_NAMES[i]}
            className="flex flex-col gap-5 rounded-3xl border border-hairline bg-elevated/60 p-7 shadow-glass"
          >
            <Stars />
            <p className="flex-1 text-pretty text-ink/90">“{item.quote}”</p>
            <div className="border-t border-hairline pt-5">
              <p className="font-serif text-lg text-ink">{TESTIMONIAL_NAMES[i]}</p>
              <p className="font-mono text-[0.62rem] uppercase tracking-widemono text-ink-muted">
                {item.role}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* Instagram-style showcase grid */}
      <div className="mt-8 flex items-center justify-between">
        <Reveal>
          <span className="font-mono text-[0.62rem] uppercase tracking-widemono text-ink-muted">
            @cono_chocolate
          </span>
        </Reveal>
      </div>
      <RevealGroup className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" stagger={0.07}>
        {GRID.map((g) => (
          <RevealItem as="figure" key={g.asset}>
            <Media
              name={g.asset}
              alt={g.alt}
              tone={g.tone}
              className="group aspect-square w-full"
              imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-105"
            />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}
