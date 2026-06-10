# /public/assets — image swap-in guide

Every `<Media name="…" />` in the app points at a file in this folder. Until a
real file exists, the app shows an on-brand cocoa-tone **placeholder** captioned
with the filename — so nothing breaks and you can see every slot. Drop a real
photo with the matching name here and it appears automatically (no code change).

Recommended: high-resolution, warm/dark, cinematic. Landscape ~2000px wide,
square ~1400px, product PNGs on transparent or dark background.

| Filename | Used in | Suggested shot |
|---|---|---|
| `hero-cocoa-roast.jpg` | Hero background | Roasting cocoa beans / molten chocolate, dark vignette _(supplied)_ |
| `cocoa-beans.jpg` | Who We Are | Roasted cocoa beans, close-up |
| `chocolate-bars.jpg` | Who We Are | Stacked artisan bars |
| `artisan-making.jpg` | Who We Are | Chocolatier hands at work |
| `premium-packaging.jpg` | Who We Are | Finished Cono packaging |
| `product-choco-bar.png` | Products | Choco Bar pack + close-up |
| `product-choco-grain.png` | Products | Choco Grain pack + close-up |
| `product-choco-bites.png` | Products | Choco Bites pack + close-up |
| `plantation-menoreh.jpg` | Resource & Quality | Cocoa plantation, Menoreh hills |
| `melted-chocolate-pour.jpg` | Resource & Quality | Tempered chocolate pour |
| `ingredients-closeup.jpg` | Resource & Quality | Natural ingredient close-ups |
| `experience-menoreh-hill.jpg` | Brand Experience | Guests/tour on the hill |
| `gram-1.jpg` … `gram-6.jpg` | Customer Experience | Instagram-style lifestyle grid (6) |
| `closing-chocolate.jpg` | Contact / Thank You | Dark cinematic chocolate backdrop |
| `logo.svg` _or_ `logo.png` | Header lockup | Your brand logo (transparent, light/white art) — auto-used when present |

## Social share image (Open Graph / Twitter Card)

`index.html` references **`/og-image.jpg`** for `og:image` / `twitter:image`. This
file lives at **`public/og-image.jpg`** (served at the site root, _not_ in
`/assets`) so social platforms can fetch it directly.

> ⚠️ **Placeholder needed.** `public/og-image.jpg` does not yet contain a real
> photo. Drop in a **1200×630** cinematic chocolate image (warm/dark, on-brand —
> e.g. molten chocolate or roasting cocoa with the Cono lockup) before launch, or
> link previews on Facebook / LinkedIn / WhatsApp / X will be broken. Keep the
> filename and dimensions so the meta tags resolve unchanged.

> Product set note: the app uses **Choco Bar / Choco Grain / Choco Bites** (per
> the brief). The source PDF shows **Choco Bar / Choco Crumble / Choco Spread** —
> confirm the final set and rename product assets + `src/sections/Products.tsx`
> if needed.
