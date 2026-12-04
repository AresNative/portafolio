/** @type {import('tailwindcss').Config} */
export default {
  // Le decimos a Tailwind que busque el atributo data-theme="dark"
  darkMode: ["class", '[data-theme="dark"]'],

  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};