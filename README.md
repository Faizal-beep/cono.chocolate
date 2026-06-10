# Cono Chocolate — Landing Page

A single-page, scroll-based landing site for **Cono Chocolate**, a premium
artisan chocolate brand from the Menoreh hills (Ngargoretno, Salaman, Magelang,
Indonesia). Cinematic, dark, editorial — built to feel like a high-end European
chocolate maison.

## Tech stack

- **Vite + React + TypeScript** — single-page app, sections stacked vertically
- **Tailwind CSS** — driven by design tokens defined as CSS variables in
  [`src/index.css`](src/index.css) (`:root`) and mapped in
  [`tailwind.config.js`](tailwind.config.js)
- **Framer Motion** — scroll reveals, staggered entrances, hover micro-interactions
- **Lenis** — buttery smooth scrolling (the package formerly published as
  `@studio-freight/lenis`, now simply `lenis`)
- **GSAP + ScrollTrigger** — the looping wave / parallax motion graphics
- **Google Fonts** via `<link>` in [`index.html`](index.html): Archivo / Anton
  (display), Fraunces (serif accent), Inter (body), Space Mono (labels)

No backend — all CTAs are visual or link out via `mailto:` / `wa.me`.

## Run it

```bash
npm install
npm run dev      # start the dev server (Vite prints the local URL)
```

Other scripts:

```bash
npm run build      # type-check + production build to /dist
npm run preview    # preview the production build
npm run typecheck  # tsc --noEmit
```

> Requires Node 18+ (developed on Node 22).

## Structure

```
src/
  App.tsx                  # composition: provider + header + 7 sections
  index.css                # design tokens (:root) + base + utilities
  lib/SmoothScroll.tsx     # Lenis provider + scrollTo() for nav
  components/
    Section.tsx            # shared section wrapper (anchor, rhythm, container)
    Reveal.tsx             # scroll fade-in + RevealGroup/RevealItem (stagger)
    Button.tsx             # dark glassy CTA (hover lift + amber border glow)
    Eyebrow.tsx            # mono uppercase kicker
    Media.tsx              # <img> with cocoa-tone placeholder fallback
    Logo.tsx               # inline SVG cocoa-pod mark + wordmark lockup
    Header.tsx             # sticky transparent header + nav + mobile menu
    WaveBackground.tsx     # GSAP looping wave + scroll parallax
  sections/
    Hero.tsx               # 1 — cover
    WhoWeAre.tsx           # 2
    Products.tsx           # 3
    ResourceQuality.tsx    # 4
    BrandExperience.tsx    # 5
    CustomerExperience.tsx # 6
    Contact.tsx            # 7 — thank you + footer
public/
  favicon.svg
  assets/                  # drop real photos here (see assets/README.md)
```

## Animation & accessibility

- Lenis smooth scroll site-wide; nav links ease to sections via `scrollTo`.
- `Reveal` / `RevealGroup` handle enter-viewport fades and staggered groups.
- Hover: button lift + border glow, product-card lift + image zoom, nav underline grow.
- Looping wave + parallax in the hero and the Resource & Quality section.
- **`prefers-reduced-motion`** is respected everywhere: Lenis is not started,
  parallax/large motion is disabled, and reveals collapse to simple fades.
- Semantic HTML, `alt` text on all imagery, visible focus rings, keyboard-navigable nav.
- Below-the-fold images are `loading="lazy"`; fonts load with `display=swap`.

## Swapping in real assets

Images render as labeled placeholders until you add the real files. See
[`public/assets/README.md`](public/assets/README.md) for the full filename map.
Just drop a file with the matching name into `public/assets/` — it appears
automatically, no code change needed.

## Copy / data to confirm (flagged from the brief)

These are intentionally **not** silently guessed — confirm and update:

| Item | Current value | Where |
|---|---|---|
| **Product set** | Choco Bar / Choco Grain / Choco Bites (per brief) — PDF shows Choco Bar / Choco Crumble / Choco Spread | [`src/sections/Products.tsx`](src/sections/Products.tsx) |
| **Website domain** | `www.conochocolate.com` (PDF prints `conochococlate.com`, likely a typo) | [`src/sections/Contact.tsx`](src/sections/Contact.tsx) |
| **Email** | `hello@conochocolate.com` (placeholder) | `Contact.tsx` |
| **TikTok handle** | `@cono_chocolate` (placeholder) | `Contact.tsx` |
| **Store address / map** | Ngargoretno, Salaman, Magelang (+ generic Maps link) | `Contact.tsx` |
| **WhatsApp** | `+62 851-6109-7971` → `wa.me/6285161097971` | `Contact.tsx`, `BrandExperience.tsx` |
| **QR code** | placeholder box | `Contact.tsx` |

Other copy (taglines, testimonials, experience captions) lives inline in each
section file and is easy to edit.
