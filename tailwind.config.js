/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          50: '#edf2ff',
          100: '#dfe8ff',
          200: '#bccbff',
          300: '#8aa2ff',
          400: '#5877ff',
          500: '#2f4ff5',
          600: '#1f3bcb',
          700: '#162b9e',
          800: '#0f1e6f',
          900: '#0b154c',
          950: '#0b1220'
        },
        accent: {
          400: '#37e8ff',
          500: '#0ae1ff',
          600: '#00b9d6'
        }
      },
      boxShadow: {
        glow: '0 0 0 2px rgba(55,232,255,0.3), 0 10px 25px rgba(10,225,255,0.15)'
      }
    },
  },
  plugins: [],
};


