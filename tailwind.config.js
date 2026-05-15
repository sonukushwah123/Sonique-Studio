/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F4EC',
        champagne: '#E8D9B5',
        gold: {
          50:  '#FBF5E6',
          100: '#F4E6BE',
          200: '#E8CD81',
          300: '#D9B25A',
          400: '#C9962E',
          500: '#B6841F',
          600: '#8E6515',
          700: '#684A0F',
          800: '#46310A',
          900: '#2A1D06',
        },
        ink: '#0A0A0A',
        smoke: '#15131A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(ellipse at center, rgba(232,217,181,0.25) 0%, rgba(10,10,10,0) 60%)',
        'gold-grad': 'linear-gradient(120deg, #F4E6BE 0%, #D9B25A 50%, #C9962E 100%)',
        'noise': "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      boxShadow: {
        gold: '0 0 40px -10px rgba(217,178,90,0.55)',
        'gold-soft': '0 0 80px -20px rgba(244,230,190,0.45)',
        'inner-glow': 'inset 0 0 40px rgba(244,230,190,0.15)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        flicker: {
          '0%,100%': { opacity: 1 },
          '45%':     { opacity: 0.85 },
          '55%':     { opacity: 1 },
        },
      },
      animation: {
        floaty:  'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        flicker: 'flicker 4s linear infinite',
      },
    },
  },
  plugins: [],
}
