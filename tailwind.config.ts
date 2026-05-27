import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1D3A',
          50:  '#E8ECF2',
          100: '#C5D0E0',
          200: '#9AAFC9',
          300: '#6F8DB2',
          400: '#4F739F',
          500: '#2F598C',
          600: '#1E3A5F',
          700: '#162847',
          800: '#0E1E38',
          900: '#0B1D3A',
        },
        gold: {
          DEFAULT: '#C9A84C',
          50:  '#FAF6EC',
          100: '#F2E8CA',
          200: '#E9D9A3',
          300: '#DFC97C',
          400: '#D4AF6A',
          500: '#C9A84C',
          600: '#B8912E',
          700: '#9A7924',
          800: '#7D611B',
          900: '#5F4912',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':  'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
