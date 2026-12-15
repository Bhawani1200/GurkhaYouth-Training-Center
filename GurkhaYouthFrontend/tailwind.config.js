/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs",
    "./public/js/**/*.js",
    "./src/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f3f6f4',
          100: '#e2eae5',
          200: '#c5d6cc',
          300: '#9db8a8',
          400: '#6f957f',
          500: '#4c765f',
          600: '#395d4a',
          700: '#2c4a3b',
          800: '#22382c',
          900: '#1a2e23',
          950: '#122119'
        },
        crimson: {
          50: '#fdf3f1',
          100: '#fce5e1',
          200: '#f9cec7',
          300: '#f3aba0',
          400: '#e77b6a',
          500: '#d4513d',
          600: '#a83226',
          700: '#8f281e',
          800: '#76231b',
          900: '#63211b'
        },
        cream: {
          50: '#fcfbf8',
          100: '#faf8f4',
          200: '#f3f0e8',
          300: '#e7e3da',
          400: '#d5cfc2'
        },
        // Keep olive & gold aliases mapped cleanly so inner pages inherit the new editorial palette
        olive: {
          50: '#f3f6f4',
          100: '#e2eae5',
          200: '#c5d6cc',
          300: '#9db8a8',
          400: '#6f957f',
          500: '#4c765f',
          600: '#395d4a',
          700: '#2c4a3b',
          800: '#1a2e23',
          900: '#1a2e23',
          950: '#122119'
        },
        gold: {
          50: '#fdf3f1',
          100: '#fce5e1',
          400: '#e77b6a',
          500: '#a83226',
          600: '#a83226',
          700: '#8f281e'
        }
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
