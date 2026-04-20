/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F3EE',
        linen: '#E8E2D9',
        'linen-dark': '#D6CFC4',
        forest: '#2C4A3E',
        'forest-light': '#3D6357',
        'forest-muted': 'rgba(44,74,62,0.08)',
        'forest-border': 'rgba(44,74,62,0.2)',
        sand: '#C9B99A',
        'sand-light': '#E0D6C6',
        sage: '#8FA89F',
        carbon: '#1A1A18',
        'carbon-60': '#5C5C5A',
        'carbon-30': '#9C9C9A',
        border: '#DDD8CF',
        white: '#FFFFFF',
      },
      fontFamily: {
        serif: ['Libre Baskerville', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1320px',
      },
    },
  },
  plugins: [],
};
