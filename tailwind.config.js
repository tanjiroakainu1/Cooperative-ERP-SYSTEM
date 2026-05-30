/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '480px',
      },
      colors: {
        coop: {
          dark: '#9a3412',
          DEFAULT: '#ea580c',
          light: '#fb923c',
          accent: '#fbbf24',
          candy: '#ff6b35',
          peach: '#ffb347',
          cream: '#fff7ed',
          glow: '#ff8500',
        },
        candy: {
          orange: '#ff7a18',
          tangerine: '#ff9f1c',
          coral: '#ff6b6b',
          cream: '#fff4e6',
          mango: '#ffbe0b',
          sunset: '#ff5e00',
        },
      },
      boxShadow: {
        candy: '0 10px 40px -10px rgba(234, 88, 12, 0.35)',
        'candy-lg': '0 20px 50px -15px rgba(255, 107, 53, 0.4)',
      },
      backgroundImage: {
        'candy-gradient': 'linear-gradient(135deg, #ff6b35 0%, #ff9f1c 45%, #fbbf24 100%)',
        'candy-sidebar': 'linear-gradient(180deg, #7c2d12 0%, #ea580c 50%, #fb923c 100%)',
        'candy-page': 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #fed7aa 100%)',
      },
    },
  },
  plugins: [],
};
