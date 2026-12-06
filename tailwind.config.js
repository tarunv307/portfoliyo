/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d0d9',
          600: '#8a1c33',
          700: '#6b1126',
          800: '#530b1c',
          900: '#3c0613',
          950: '#27030b',
        },
        cream: {
          50: '#fdfbf7',
          100: '#f7f1e7',
          200: '#efe3d1',
          300: '#e2ceb2',
          400: '#cfb089',
        },
        ink: {
          900: '#1b1113',
          700: '#3f2c30',
          500: '#6f595d',
        },
      },
      fontFamily: {
        display: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(60, 6, 19, 0.22)',
        ticket: '0 20px 50px -15px rgba(27, 17, 19, 0.18), 0 0 0 1px rgba(83, 11, 28, 0.08)',
      },
    },
  },
  plugins: [],
};
