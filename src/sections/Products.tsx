import { motion, useReducedMotion } from 'framer-motion'
import Section from '@/components/Section'
import Eyebrow from '@/components/Eyebrow'
import Media from '@/components/Media'
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal'
import { useI18n } from '@/i18n/LanguageProvider'

// NOTE (confirm): spec product set = Choco Bar / Choco Grain / Choco Bites.
// The source PDF instead shows Choco Bar / Choco Crumble / Choco Spread.
// Product names + descriptions are translated (see i18n); the visual data
// (number, image, tone) stays here and is matched by index.
const PRODUCTS = [
  { no: '01', asset: 'product-choco-bar.jpg', tone: 'cocoa' as const },
  { no: '02', asset: 'product-choco-grain.jpg', tone: 'bean' as const },
  { no: '03', asset: 'product-choco-bites.jpg', tone: 'amber' as const },
]

export default function Products() {
  const reduce = useReducedMotion()
  const { t } = useI18n()

  return (
    <Section id="products" aria-label={t.products.heading} className="bg-elevated/40">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <Reveal>
            <Eyebrow>{t.products.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-[2.5rem] font-extrabold uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl lg:text-6xl">
              {t.products.heading}
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-[34rem] whitespace-normal text-pretty text-ink-muted xl:whitespace-pre-line xl:text-right">
            {t.products.intro}
          </p>
        </Reveal>
      </div>

      <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3" stagger={0.14}>
        {PRODUCTS.map((p, i) => {
          const item = t.products.items[i]
          return (
          <RevealItem key={p.no} as="figure">
            <motion.article
              whileHover={reduce ? undefined : { y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-base/60 shadow-glass transition-shadow duration-500 hover:shadow-lift"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Media
                  name={p.asset}
                  alt={`${item.name} — Cono Chocolate`}
                  tone={p.tone}
                  rounded={false}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-[1.06]"
                />
                <span className="pointer-events-none absolute right-5 top-5 font-mono text-[0.62rem] tracking-widemono text-ink/70">
                  {p.no}
                </span>
              </div>
              <figcaption className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-2xl text-ink">{item.name}</h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-widemono text-amber opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {t.products.discover} <span aria-hidden>→</span>
                </span>
              </figcaption>
            </motion.article>
          </RevealItem>
          )
        })}
      </RevealGroup>
    </Section>
  )
}
