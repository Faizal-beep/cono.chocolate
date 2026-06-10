import type { ReactNode } from 'react'
import Eyebrow from '@/components/Eyebrow'
import Button from '@/components/Button'
import Media from '@/components/Media'
import Reveal from '@/components/Reveal'
import { BrandLogo, LogoMark } from '@/components/Logo'
import { useI18n } from '@/i18n/LanguageProvider'

// SWAP-IN / CONFIRM: placeholders flagged below per the brief. `labelKey` maps
// to the translated label; values/links are brand data (not translated).
const CONTACTS = [
  { labelKey: 'website', value: 'www.conochocolate.com', href: 'https://www.conochocolate.com' },
  { labelKey: 'instagram', value: '@cono_chocolate', href: 'https://instagram.com/cono_chocolate' },
  { labelKey: 'tiktok', value: '@cono_chocolate', href: 'https://tiktok.com/@cono_chocolate' }, // confirm handle
  { labelKey: 'whatsapp', value: '+62 851-6109-7971', href: 'https://wa.me/6285161097971' },
  { labelKey: 'email', value: 'hello@conochocolate.com', href: 'mailto:hello@conochocolate.com' }, // placeholder
  { labelKey: 'location', value: 'Ngargoretno, Salaman, Magelang', href: 'https://maps.google.com/?q=Ngargoretno,+Salaman,+Magelang' }, // map placeholder
] as const

function Social({ label, href, children }: { label: string; href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors duration-300 hover:border-amber hover:text-amber"
    >
      {children}
    </a>
  )
}

export default function Contact() {
  const { t } = useI18n()
  return (
    <footer id="contact" aria-label={t.nav.contact} className="relative overflow-hidden">
      {/* Dark cinematic chocolate backdrop (mirrors PDF closing page) */}
      <div className="absolute inset-0 -z-10">
        <Media
          name="closing-chocolate.jpg"
          alt="Sunrise over the Menoreh hills and volcano"
          tone="deep"
          parallax
          parallaxAmount={7}
          cursorParallax
          cursorDepth={20}
          cursorTilt={1.8}
          rounded={false}
          className="h-full w-full"
        />
        {/* Legibility overlay: heavy top (lockup) + bottom (contact grid),
            lighter mid-band so the mountain stays visible. Cinematic. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(125% 95% at 50% 30%, transparent 30%, rgba(11,9,7,0.5) 100%), linear-gradient(180deg, rgba(11,9,7,0.92) 0%, rgba(11,9,7,0.68) 33%, rgba(11,9,7,0.55) 50%, rgba(11,9,7,0.8) 76%, rgba(11,9,7,0.97) 100%)',
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-content px-6 py-28 md:px-10 md:py-36 lg:px-16">
        {/* Centered Thank You lockup */}
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow rule={false}>{t.contact.thankYou}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 flex justify-center">
              <BrandLogo
                height={104}
                fallback={
                  <span className="inline-flex flex-col items-center gap-3">
                    <LogoMark className="h-16 w-16" />
                    <span className="font-serif text-3xl text-cream">Cono</span>
                  </span>
                }
              />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className="mt-2 font-display text-[2.1rem] font-black uppercase leading-[1.05] tracking-tightest text-ink sm:text-[3.15rem]">
              {/* Split on the comma → two balanced lines, in any language. */}
              {t.hero.subheading.split(/,\s*/).map((part, i, arr) => (
                <span key={i} className="block">
                  {part}
                  {i < arr.length - 1 ? ',' : ''}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-6 max-w-md text-pretty text-ink-muted">
              {t.contact.tagline}
            </p>
          </Reveal>
        </div>

        {/* Contact grid + QR */}
        <div className="mt-20 grid gap-12 border-t border-hairline pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="font-mono text-[0.62rem] uppercase tracking-widemono text-amber">
              {t.contact.getInTouch}
            </p>
            <p className="mt-4 max-w-xs text-pretty text-ink-muted">
              {t.contact.getInTouchSub}
            </p>

            {/* QR placeholder box. SWAP-IN: real QR to menu / reservation. */}
            <div className="mt-8 inline-flex flex-col items-center gap-2">
              <div
                aria-label="QR code placeholder"
                role="img"
                className="grid h-28 w-28 place-items-center rounded-xl border border-hairline bg-base/60"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, var(--hairline) 0 6px, transparent 6px 12px)',
                }}
              >
                <span className="rounded bg-base px-2 py-1 font-mono text-[0.5rem] uppercase tracking-widemono text-ink-muted">
                  QR
                </span>
              </div>
              <span className="font-mono text-[0.55rem] uppercase tracking-widemono text-ink-muted">
                {t.contact.scanToOrder}
              </span>
            </div>
          </Reveal>

          {/* Right-aligned contact data (mono labels), per the PDF */}
          <Reveal delay={0.08} className="lg:col-span-9">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
              {CONTACTS.map((c) => (
                <a
                  key={c.labelKey}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex flex-col items-start gap-1.5 bg-base/80 px-6 py-5 transition-colors duration-300 hover:bg-elevated sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <dt className="font-mono text-[0.6rem] uppercase tracking-widemono text-ink-muted">
                    {t.contact.labels[c.labelKey]}
                  </dt>
                  <dd className="text-left font-serif text-ink transition-colors group-hover:text-amber sm:text-right">
                    {c.value}
                  </dd>
                </a>
              ))}
            </dl>

            <div className="mt-10 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
              <Button href="mailto:hello@conochocolate.com" variant="amber">
                {t.contact.partner}
              </Button>
              <div className="flex items-center gap-3">
                <Social label="Instagram" href="https://instagram.com/cono_chocolate">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </Social>
                <Social label="TikTok" href="https://tiktok.com/@cono_chocolate">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M16.5 3c.3 2 1.6 3.6 3.5 3.9v2.6c-1.3 0-2.6-.4-3.7-1.1v5.9a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v2.7a2.7 2.7 0 1 0 1.9 2.6V3h2.8Z" />
                  </svg>
                </Social>
                <Social label="WhatsApp" href="https://wa.me/6285161097971">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7L7 20.4A10 10 0 1 0 12 2Zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.6-.6a9 9 0 0 1-3.6-3.2c-.3-.4-.7-1.1-.7-1.7 0-.7.3-1 .5-1.2.2-.2.4-.2.5-.2h.4c.1 0 .3 0 .5.4l.6 1.5c0 .1.1.3 0 .4l-.3.4-.3.3c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.3.1.5-.1l.6-.7c.1-.2.3-.2.5-.1l1.5.7c.2.1.3.2.4.3 0 .1 0 .6-.2 1.2Z" />
                  </svg>
                </Social>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Footer baseline */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-8 sm:flex-row">
          <p className="font-mono text-[0.58rem] uppercase tracking-widemono text-ink-muted">
            © {new Date().getFullYear()} {t.contact.footerName}
          </p>
          <p className="font-mono text-[0.58rem] uppercase tracking-widemono text-ink-muted">
            {t.contact.footerTag}
          </p>
        </div>
      </div>
    </footer>
  )
}
