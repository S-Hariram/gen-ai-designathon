/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hexaware: {
          blue: '#3C2CDA',
          navy: '#040D43',
          darkblue: '#07125E',
          brightblue: '#1D86FF',
          electric: '#14CBDE',
          bg: '#F4EFF2',
          surface: '#F8F8F9',
          border: '#CBD0E5',
          borderDark: '#535983',
          honey: '#EA9D00',
          canary: '#F4CB4E',
          silver: '#8088A7',
          error: '#DA2D2C',
        },
      },
      fontFamily: {
        sans: ['Heebo', 'system-ui', 'sans-serif'],
        headline: ['Manrope', 'sans-serif'],
        body: ['Heebo', 'sans-serif'],
      },
      borderRadius: {
        card: '8px',
        button: '6px',
      },
    },
  },
  plugins: [],
}
