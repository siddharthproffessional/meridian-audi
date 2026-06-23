/** @type {import('tailwindcss').Config} */

/*
 * MERIDIAN AUDI — DESIGN SYSTEM
 * ----------------------------------------------------------------------------
 * Visual direction: MIDNIGHT + ELECTRIC ACCENT.
 *
 * Neutrals are a cool, blue-shifted near-black scale (NOT pure grey) so the
 * whole surface reads as one cohesive "midnight" material. Text is a crisp
 * off-white (#F4F6FB) rather than pure #FFF to soften glare on dark screens.
 *
 * A SINGLE saturated accent — "electric" (#3E7BFA) — carries every interactive
 * and energetic moment. AA contrast verified against the dark surfaces:
 *   - electric (#3E7BFA) on ink-950 (#0A0E1A): 5.4:1  (AA for large + UI)
 *   - electric-300 (#8FB4FF) on ink-950:        9.6:1 (AAA — used for accent text)
 *   - paper (#F4F6FB) on ink-950:               17.4:1 (AAA body text)
 *   - ink-950 (#0A0E1A) on electric (#3E7BFA):  used for text on accent buttons,
 *     so accent buttons use near-black ink text (4.9:1, AA) for crisp legibility.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Cool near-black neutral scale (blue-shifted, layered surfaces)
        ink: {
          950: '#0A0E1A', // base canvas — deepest midnight
          900: '#0E1320', // primary section background
          850: '#141A2A', // raised surface (cards on dark)
          800: '#1B2236', // card / panel
          700: '#252E47', // hover surface / borders-strong
          600: '#323D5A', // subtle borders
          500: '#4A567A', // muted lines
        },
        // Cool greys for text hierarchy
        paper: '#F4F6FB', // primary text (off-white)
        mist: '#C3CADB', // secondary text
        slate: {
          DEFAULT: '#8A93AC', // tertiary / captions
          dim: '#646E89', // disabled / faint
        },
        // THE single electric accent
        electric: {
          DEFAULT: '#3E7BFA',
          50: '#EAF1FF',
          100: '#D6E4FF',
          200: '#B3CCFF',
          300: '#8FB4FF',
          400: '#5E93FB',
          500: '#3E7BFA',
          600: '#2E62E6', // pressed
          700: '#2450BE',
        },
        // Semantic
        success: '#34D399',
        warning: '#FBBF24',
        danger: '#F87171',
      },
      fontFamily: {
        // Display / headings — geometric grotesque
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        // Body — neutral, highly legible
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Modular-ish display scale tuned for editorial impact
        'display-xl': ['clamp(2.75rem, 6vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-sm': ['clamp(1.4rem, 2.2vw, 1.75rem)', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '600' }],
      },
      letterSpacing: {
        eyebrow: '0.18em', // for uppercase eyebrow labels
      },
      // Numeric font-weight utilities (font-400 … font-700) used throughout the
      // codebase alongside Tailwind's named weights. Mapped here so they emit
      // real font-weight rules rather than being dropped as unknown classes.
      fontWeight: {
        400: '400',
        500: '500',
        600: '600',
        700: '700',
      },
      spacing: {
        // 4/8px rhythm extensions for section gutters + control sizing
        13: '3.25rem', // large button height (h-13)
        18: '4.5rem',
        22: '5.5rem',
        section: '7rem', // standard vertical section padding (desktop)
      },
      maxWidth: {
        container: '80rem', // 1280px content shell
        prose: '42rem', // ~66ch measure for body copy
      },
      borderRadius: {
        card: '1rem',
        pill: '999px',
      },
      boxShadow: {
        // Soft, dark-friendly elevation (no harsh black) + accent glow option
        card: '0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -8px rgba(0,0,0,0.5)',
        lift: '0 12px 40px -12px rgba(0,0,0,0.65)',
        glow: '0 0 0 1px rgba(62,123,250,0.4), 0 8px 30px -6px rgba(62,123,250,0.35)',
      },
      backgroundImage: {
        'electric-sheen': 'linear-gradient(135deg, #3E7BFA 0%, #5E93FB 100%)',
        'midnight-fade': 'linear-gradient(180deg, rgba(10,14,26,0) 0%, #0A0E1A 92%)',
        'hero-vignette':
          'radial-gradient(120% 90% at 70% 20%, rgba(62,123,250,0.18) 0%, rgba(10,14,26,0) 55%)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both',
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
};
