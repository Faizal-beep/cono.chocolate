import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Logo from './Logo'
import { useSmoothScroll } from '@/lib/SmoothScroll'
import { useI18n } from '@/i18n/LanguageProvider'
import { LANGS } from '@/i18n/translations'

const NAV = [
  { key: 'home', target: '#hero' },
  { key: 'about', target: '#who-we-are' },
  { key: 'contact', target: '#contact' },
] as const

/** ID / EN pill switcher. Active language is highlighted in amber. */
function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t.a11y.switchLanguage}
      className={[
        'flex items-center rounded-full border border-hairline bg-white/[0.02] p-0.5',
        className,
      ].join(' ')}
    >
      {LANGS.map((l) => {
        const active = lang === l.code
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            className={[
              'rounded-full px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-widemono transition-colors duration-300',
              active ? 'bg-amber text-base' : 'text-ink-muted hover:text-ink',
            ].join(' ')}
          >
            {l.label}
          </button>
        )
      })}
    </div>
  )
}

export default function Header() {
  const { scrollTo } = useSmoothScroll()
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (target: string) => {
    setMenuOpen(false)
    scrollTo(target, { offset: -10 })
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-editorial',
        scrolled
          ? 'border-b border-hairline bg-base/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-10 lg:px-16">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            go('#hero')
          }}
          aria-label={t.a11y.backToTop}
          className="rounded-lg"
        >
          <Logo />
        </a>

        {/* Desktop nav + language switcher */}
        <div className="hidden items-center gap-3 md:flex">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-2">
              {NAV.map((item) => (
                <li key={item.target}>
                  <a
                    href={item.target}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.target)
                    }}
                    className="group relative rounded-full border border-hairline bg-white/[0.02] px-5 py-2 font-mono text-[0.68rem] uppercase tracking-widemono text-ink-muted transition-colors duration-300 hover:border-amber/60 hover:text-ink"
                  >
                    {t.nav[item.key]}
                    <span className="pointer-events-none absolute inset-x-5 -bottom-px h-px origin-left scale-x-0 bg-amber transition-transform duration-300 ease-editorial group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher />
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white/[0.02] md:hidden"
        >
          <div className="relative h-3.5 w-5">
            <span
              className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${
                menuOpen ? 'top-1/2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full bg-ink transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${
                menuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-base/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV.map((item) => (
                <li key={item.target}>
                  <a
                    href={item.target}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.target)
                    }}
                    className="block py-3 font-mono text-sm uppercase tracking-widemono text-ink-muted"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <LanguageSwitcher className="w-fit" />
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
