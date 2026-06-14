/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f1ede2',
        gray: '#d7d8d3',
        forest: '#2c3d10',
        sage: '#9cb84b',
        charcoal: '#36433a',
        nearblack: '#05010c',
        offwhite: '#f9f7ee',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Atkinson Hyperlegible', 'sans-serif'],
        nav: ['Open Sans', 'sans-serif'],
      },
      borderRadius: {
        pill: '100px',
      },
    },
  },
  plugins: [],
}
