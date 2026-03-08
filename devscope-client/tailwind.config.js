/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dev: {
          bg: '#0F172A', // slate-900
          surface: '#1E293B', // slate-800
          accent: '#38BDF8', // sky-400
          border: '#334155'
        }
      }
    },
  },
  plugins: [],
}
