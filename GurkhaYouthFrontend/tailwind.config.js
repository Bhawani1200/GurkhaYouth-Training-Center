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
        olive: {
          50: '#f2f7f4',
          100: '#dfece4',
          200: '#c0d9ca',
          300: '#94bea6',
          400: '#649d7e',
          500: '#428060',
          600: '#2f654a',
          700: '#25503b',
          800: '#1b4332',
          900: '#143326',
          950: '#0b1f17'
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309'
        }
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
