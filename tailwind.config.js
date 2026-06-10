/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Mapped to CSS variables defined in src/index.css (:root)
        base: 'var(--bg-base)',
        elevated: 'var(--bg-elevated)',
        cocoa: {
          900: 'var(--cocoa-900)',
          700: 'var(--cocoa-700)',
          500: 'var(--cocoa-500)',
        },
        amber: {
          DEFAULT: 'var(--amber)',
          soft: 'var(--amber-soft)',
        },
        magenta: 'var(--magenta)',
        cream: 'var(--cream)',
        ink: {
          DEFAULT: 'var(--text-primary)',
          muted: 'var(--text-muted)',
        },
        hairline: 'var(--hairline)',
      },
      fontFamily: {
        // Type system: StretchPro for display headings, Inter for body copy,
        // PPTelegraf for bold sub-heads + mono labels. Fallbacks per role.
        display: ['StretchPro', 'PPTelegraf', 'system-ui', 'sans-serif'],
        serif: ['PPTelegraf', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['PPTelegraf', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1280px',
      },
      letterSpacing: {
        tightest: '-0.04em',
        widemono: '0.22em',
      },
      lineHeight: {
        editorial: '1.7',
      },
      boxShadow: {
        glass: '0 1px 0 0 rgba(247,242,236,0.06) inset, 0 18px 50px -24px rgba(0,0,0,0.9)',
        lift: '0 30px 80px -30px rgba(0,0,0,0.95)',
        glow: '0 0 0 1px var(--amber), 0 0 30px -6px rgba(201,138,60,0.5)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'scroll-cue': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        'scroll-cue': 'scroll-cue 2s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
}
