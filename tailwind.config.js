/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        // Official brand book palette: #051C2C, #1437B5, #2251FF, #F0F0F0
        charcoal: {
          950: '#03080D',
          900: '#051C2C',
          800: '#0B2439',
          700: '#123049',
          600: '#1A3D5C',
          500: '#234E71',
        },
        lime: {
          DEFAULT: '#CFFF5E',
          400: '#DBFF85',
          500: '#CFFF5E',
          600: '#AEE032',
        },
        royal: {
          DEFAULT: '#2251FF',
          400: '#5C7CFF',
          500: '#2251FF',
          600: '#1437B5',
          700: '#102A8A',
        },
        bone: '#F0F0F0',
      },
      fontFamily: {
        // Per official brand book: English -> Frank Ruhl Libre, Hebrew -> Heebo
        display: ['"Frank Ruhl Libre"', 'Heebo', 'serif'],
        body: ['"Frank Ruhl Libre"', 'Heebo', 'serif'],
        serif: ['"Frank Ruhl Libre"', 'serif'],
        sans: ['"Heebo"', 'sans-serif'],
      },
      letterSpacing: {
        tightest2: '-0.06em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulse-glow 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
