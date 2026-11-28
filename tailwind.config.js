/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#FFF7FA',
          100: '#FFEAF2',
          200: '#FFD6E5',
          300: '#FFB8D2',
          400: '#FF9EC0',
          500: '#FF7FAE',
        },
        plum: {
          600: '#7A4A63',
          900: '#4A1D35',
        },
        cream: '#FFFDF9',
        periwinkle: {
          300: '#B9C2FF',
          shadow: '#98A4F5',
          head: '#D3D9FF',
        },
        butter: {
          300: '#FFE08A',
        },
        mint: {
          300: '#A8E6CF',
          correct: '#D9F5EA',
          shadow: '#8FDCC0',
        },
        lavender: {
          200: '#E9DDFB',
        },
        success: '#5CC9A7',
        warning: '#B45309',
        danger: '#B91C1C',
        'dashed-border': '#C9A9B8',
        'hero-blob': '#FFC2D8',
        'mascot-head': '#FFC9DD',
        'stroke-orange': '#F59E0B',
        'stroke-green': '#34B27B',
        'stroke-blue': '#5B8DEF',
        'stroke-brown': '#92400E',
      },
      fontFamily: {
        display: ['LilitaOne', 'Lilita One', 'sans-serif'],
        'sans-medium': ['PlusJakartaSans-Medium', 'Plus Jakarta Sans', 'sans-serif'],
        'sans-bold': ['PlusJakartaSans-Bold', 'Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        option: '20px',
        'this-or-that': '28px',
        story: '16px',
        sheet: '32px',
        'hero-card': '28px',
        'compact-card': '18px',
        bubble: '22px',
      },
    },
  },
  plugins: [],
};
