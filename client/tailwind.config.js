/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9ebff',
          200: '#b6d8ff',
          300: '#86bdff',
          400: '#4e97ff',
          500: '#2570eb',
          600: '#1a56d6',
          700: '#1744ad',
          800: '#193b8a',
          900: '#19346e',
        },
        accent: {
          400: '#ffb547',
          500: '#ff9d1c',
          600: '#e8870b',
        },
        ink: {
          700: '#1f2a44',
          800: '#141c2f',
          900: '#0b1120',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
