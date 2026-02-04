/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1F2823",  // Hijau Gelap
        accent: "#3A5F40",   // Hijau Nitama
        cream: "#FAFAF8",    // Background Putih Tulang
        white: "#FFFFFF",
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Montserrat"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}