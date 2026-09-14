/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#211F1D',
        'bg-2': '#2B2926',
        panel: '#322F2A',
        'panel-2': '#3A3631',
        gold: '#C9AE85',
        'gold-soft': '#E4D3B5',
        cream: '#F4EFE6',
        'cream-dim': '#C9C2B4',
        pink: '#D98FA5',
        sage: '#93A06D',
        rule: 'rgba(228,211,181,0.18)',
        canvas: {
          default: '#211F1D'
        },
        surface: {
          1: '#2B2926',
          2: '#322F2A',
          3: '#3A3631'
        },
        brand: {
          primary: '#C9AE85',
          highlight: '#E4D3B5'
        },
        text: {
          primary: '#F4EFE6',
          secondary: '#C9C2B4',
          muted: '#7E776E'
        },
        accent: {
          flora: '#D98FA5',
          foliage: '#93A06D'
        },
        border: {
          hairline: 'rgba(228, 211, 181, 0.18)',
          'hairline-subtle': 'rgba(228, 211, 181, 0.08)'
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Noto Serif"', 'serif'],
        display: ['"Fraunces"', 'serif'],
        jost: ['"Jost"', 'sans-serif']
      },
      borderRadius: {
        DEFAULT: '2px',
        md: '2px',
        lg: '2px',
        xl: '2px',
        '2xl': '2px',
        '3xl': '2px',
      }
    },
  },
  plugins: [],
}
