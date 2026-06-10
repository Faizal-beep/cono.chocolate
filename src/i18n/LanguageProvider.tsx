import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { translations, type Lang, type Translation } from './translations'

const STORAGE_KEY = 'cono-lang'

function isLang(v: string | null): v is Lang {
  return v === 'en' || v === 'id'
}

/**
 * First-visit language resolution:
 *  1. A previously saved choice in localStorage wins.
 *  2. Otherwise sniff the browser languages — anything starting with "id"
 *     (id, id-ID, …) → Indonesian; everything else (en-US, en-GB, …) → English.
 */
function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* localStorage blocked — fall through to detection */
  }
  const candidates = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]
  return candidates.some((l) => l.toLowerCase().startsWith('id')) ? 'id' : 'en'
}

type I18nContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Translation
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Lazy initializer reads the saved/detected language on first render, so the
  // correct language paints immediately (no English flash for ID visitors).
  const [lang, setLangState] = useState<Lang>(detectInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* persistence unavailable — selection still applies for this session */
    }
  }, [])

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within a LanguageProvider')
  return ctx
}
