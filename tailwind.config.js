/** @type {import('tailwindcss').Config} */
export default {
  content: ["./play.html"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body:    ['var(--font-body)',    'sans-serif'],
      }
    }
  },
  plugins: [],
}
