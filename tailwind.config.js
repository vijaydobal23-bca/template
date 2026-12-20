/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['grotesk', 'sans-serif'],
        neuehaas: ['neuehaas', 'sans-serif'],
        bebasneue: ['bebasneue', 'sans-serif'],
        glacial: ['glacial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
