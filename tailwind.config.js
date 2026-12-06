/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#05070d', 900: '#0a0e1a', 850: '#0e1322', 800: '#131a2c', 700: '#1c2540', 600: '#2a3556' },
        paper: { DEFAULT: '#efe4cc', dim: '#cfc2a6', faint: '#9d937f' },
        amber: { glow: '#f0b24a', DEFAULT: '#e0a23c', deep: '#a8711f' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
