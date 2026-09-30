/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',
          accent: '#38bdf8',
          card: '#1e293b'
        }
      }
    },
  },
  plugins: [],
}
