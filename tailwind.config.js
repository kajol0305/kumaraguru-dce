/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Barlow', 'system-ui', 'sans-serif'],
      },
      // The whole site uses only these three colours (plus their opacities).
      colors: {
        red: '#cc332e',
        ink: '#252525',
        white: '#ffffff',
      },
    },
  },
  plugins: [],
};
