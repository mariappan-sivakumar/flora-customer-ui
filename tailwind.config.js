/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-2': 'var(--bg-band)',
        'bg-band': 'var(--bg-band)',
        'bg-band-2': 'var(--bg-band-2)',
        panel: 'var(--surface)',
        'panel-2': 'var(--surface-alt)',
        gold: 'var(--gold)',
        'gold-soft': 'var(--gold-hover)',
        'gold-hover': 'var(--gold-hover)',
        'gold-text': 'var(--gold-text)',
        'on-gold': 'var(--on-gold)',
        cream: 'var(--text-strong)',
        'cream-dim': 'var(--text-body)',
        pink: 'var(--blush)',
        blush: 'var(--blush)',
        sage: 'var(--sage)',
        'sage-tint': 'var(--sage-tint)',
        rule: 'var(--rule)',
        'rule-strong': 'var(--rule-strong)',
        canvas: {
          default: 'var(--bg)'
        },
        surface: {
          DEFAULT: 'var(--surface)',
          1: 'var(--bg-band)',
          2: 'var(--surface)',
          3: 'var(--surface-alt)'
        },
        brand: {
          primary: 'var(--gold)',
          highlight: 'var(--gold-hover)'
        },
        text: {
          primary: 'var(--text-strong)',
          secondary: 'var(--text-body)',
          muted: 'var(--text-muted)'
        },
        accent: {
          flora: 'var(--blush)',
          foliage: 'var(--sage)'
        },
        border: {
          hairline: 'var(--rule)',
          'hairline-subtle': 'var(--rule)'
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Noto Serif"', 'serif'],
        display: ['"Noto Serif"', 'serif'],
        jost: ['"DM Sans"', 'sans-serif']
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        md: '0.25rem',
        lg: '0.5rem',
        xl: '0.5rem',
        '2xl': '0.5rem',
        '3xl': '0.5rem',
      }
    },
  },
  plugins: [],
}
