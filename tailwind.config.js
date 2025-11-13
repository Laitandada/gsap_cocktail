/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
        "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html,css}", // ← include .css h
  ],
  theme: {
    extend: {
      colors: {
        yellow: "#e7d393",
        "white-100": "#efefef",
      },
      fontFamily: {
        sans: ["Mona Sans", "sans-serif"],
        serif: ["DM Serif Text", "serif"],
        "modern-negra": ["Modern Negra", "sans-serif"],
      },
    },
  },
  plugins: [],
};
