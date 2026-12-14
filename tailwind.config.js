/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
        display: ['"Barlow Condensed"', '"Outfit"', 'system-ui', 'sans-serif'],
        mono: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        dce: {
          red: '#cc332e',
          white: '#ffffff',
          dark: '#252525',
        },
      },
    },
  },
  plugins: [],
};
