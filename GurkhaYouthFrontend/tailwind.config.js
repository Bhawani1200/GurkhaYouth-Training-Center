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
        brand: {
          dark: '#0E1A16',
          surface: '#13221D',
          accent: '#D94E2A',
          crimson: '#C83E2B'
        },
        subtle: '#F7F8F9',
        ink: '#1A202C',
        muted: '#64748B',
        // Compatibility aliases for inner/admin views
        forest: {
          50: '#f2f5f4',
          100: '#dfe6e3',
          200: '#bfd0c9',
          300: '#94b0a5',
          400: '#658a7c',
          500: '#456b5d',
          600: '#325247',
          700: '#253f36',
          800: '#13221D',
          900: '#13221D',
          950: '#0E1A16'
        },
        crimson: {
          50: '#fef4f2',
          100: '#fde6e1',
          200: '#fbcfc7',
          300: '#f6ad9f',
          400: '#ee7c66',
          500: '#D94E2A',
          600: '#C83E2B',
          700: '#a73121',
          800: '#8a2b1f',
          900: '#72281f'
        },
        cream: {
          50: '#FFFFFF',
          100: '#F7F8F9',
          200: '#EEF1F4',
          300: '#E2E8F0',
          400: '#CBD5E1'
        },
        olive: {
          50: '#f2f5f4',
          100: '#dfe6e3',
          200: '#bfd0c9',
          300: '#94b0a5',
          400: '#658a7c',
          500: '#456b5d',
          600: '#325247',
          700: '#253f36',
          800: '#13221D',
          900: '#0E1A16',
          950: '#0E1A16'
        },
        gold: {
          50: '#fef4f2',
          100: '#fde6e1',
          400: '#ee7c66',
          500: '#D94E2A',
          600: '#C83E2B',
          700: '#a73121'
        }
      },
      fontFamily: {
        heading: ['Montserrat', 'Inter', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
