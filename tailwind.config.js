/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./{app,components,lib,pages,hooks}/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#B38A4A',
          primary: '#B38A4A',
          accent: '#B38A4A',
          attention: '#D94F30',
          ice: '#F3E5CA',
          slate: '#B38A4A',
          surface: '#F3E5CA',
          light: '#F3E5CA',
          foreground: '#2F2416',
          dark: '#2F2416',
          muted: '#F3E5CA',
          black: '#2F2416',
          white: '#FFFFFF',
          text: '#2F2416',
          background: '#F3E5CA',
          purple: '#B38A4A',
          'purple-light': '#F3E5CA',
          'purple-dark': '#2F2416',
        },
      },
      maxWidth: {
        store: '1180px',
      },
      boxShadow: {
        store: 'none',
        'store-lg': 'none',
        'store-card': 'none',
        'store-card-hover': 'none',
        glass: 'none',
      },
      borderRadius: {
        pill: '9999px',
        card: '0.25rem',
        'card-lg': '0.375rem',
        store: '0.25rem',
        'store-lg': '0.375rem',
        'store-xl': '0.5rem',
      },
    },
  },
  plugins: [],
}
