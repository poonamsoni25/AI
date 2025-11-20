module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          purple: '#B026FF',
          blue: '#00D9FF',
          pink: '#FF006E',
          yellow: '#FFD60A',
          green: '#06FFA5',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #B026FF, 0 0 10px #B026FF, 0 0 15px #B026FF' },
          '100%': { boxShadow: '0 0 10px #B026FF, 0 0 20px #B026FF, 0 0 30px #B026FF, 0 0 40px #B026FF' },
        }
      }
    },
  },
  plugins: [],
}
