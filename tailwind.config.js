/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        primary: {
          50: '#F4FAFC',
          100: '#E8F5FA',
          200: '#D1E8F1',
          300: '#A2CEDD',
          400: '#5DAFC9',
          500: '#1684B8',
          600: '#1473A0',
          700: '#123B5D',
          800: '#0F304A',
          900: '#0C263A',
          950: '#081A28',
        },
        mint: {
          50: '#FAFCFD',
          100: '#E8F5FA',
          200: '#D1E8F1',
        },
        beige: {
          100: '#F4FAFC',
          200: '#E1F1F6',
          300: '#C3DFE9',
        },
      },
      boxShadow: {
        soft: '0 8px 24px -10px rgba(18, 59, 93, 0.16)',
        card: '0 4px 18px -6px rgba(18, 59, 93, 0.12)',
        lift: '0 18px 44px -14px rgba(18, 59, 93, 0.20)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
