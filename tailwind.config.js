/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",   // ✅ add this line
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",    // ✅ include this if using Vite
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

