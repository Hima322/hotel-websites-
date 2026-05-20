/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf8ec',
          100: '#f9edcc',
          200: '#f2d68a',
          300: '#e8bb4a',
          400: '#dfa020',
          500: '#C9A84C',
          600: '#a07830',
          700: '#7a5a22',
          800: '#5a4018',
          900: '#3a2a0e',
        },
        dark: {
          DEFAULT: '#1A1610',
          2: '#2C2518',
          3: '#0D0B08',
        },
        cream: '#FAF7F2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
