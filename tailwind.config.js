/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './pages/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
      './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
      extend: {
        colors: {
          // Custom Mexican-inspired colors for the food truck
          'villa-red': '#DC2626',
          'villa-green': '#16A34A',
          'villa-orange': '#F97316',
          'villa-yellow': '#FCD34D',
          'villa-terracotta': '#D97706',
          'villa-cream': '#FEF3C7',
        },
      },
    },
    plugins: [],
  }