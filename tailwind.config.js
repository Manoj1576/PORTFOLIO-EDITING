/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#07080B',
        surface: {
          dark: '#101116',
          light: '#15161C',
        },
        brand: {
          red: '#FF2028',
          'red-bright': '#FF3B43',
          'red-dark': '#3D0008',
          burgundy: '#2B0509',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        editorial: ['"Syne"', 'sans-serif'],
        sans: ['"Outfit"', '"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-red': '0 0 40px rgba(255, 32, 40, 0.45)',
        'glow-red-lg': '0 0 70px rgba(255, 32, 40, 0.6)',
        'surface-lg': '0 35px 90px rgba(0, 0, 0, 0.95)',
      },
      dropShadow: {
        'glow-red': '0 0 25px rgba(255, 32, 40, 0.7)',
      },
    },
  },
  plugins: [],
}
