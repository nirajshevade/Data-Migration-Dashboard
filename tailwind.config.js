/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'azure-blue': '#0078d4',
        'azure-dark': '#106ebe',
        'success': '#10b981',
        'warning': '#f59e0b',
        'error': '#ef4444'
      }
    },
  },
  plugins: [],
}
