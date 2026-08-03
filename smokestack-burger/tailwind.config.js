/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'smoke-red': '#8B1E1E',
        'smoke-dark-red': '#5C0F0F',
        'mustard-yellow': '#D4A017',
        'charcoal-black': '#1A1A1A',
        'cream-white': '#F5F0E6',
      },
      fontFamily: {
        'condensed': ['Impact', 'Arial Narrow', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
