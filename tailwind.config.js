/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFDF7',
        ink: '#173D32',
        primary: '#215B49',
        muted: '#456356',
        hero: '#F0F4EA',
        closing: '#E3EBDD',
        border: '#D5E1D4',
        accent: '#F5CB87',
      },
      fontFamily: {
        sans: ['Arial', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
