/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a", // Dark Slate (Main BG)
        surface: "#1e293b",    // Lighter Slate (Cards/Navbar)
        primary: "#38bdf8",    // Sky Blue (Buttons/Accents)
        secondary: "#94a3b8",  // Muted Text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}