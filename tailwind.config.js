/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#E8EBF2',
          100: '#C2C9DA',
          200: '#9BA6C1',
          300: '#7583A8',
          400: '#4F608F',
          500: '#364A7D',
          600: '#1E3A5F',
          700: '#15224B',
          800: '#0F1836',
          900: '#0A1024',
        },
        brand: {
          blue: '#2D5BFF',
          blueLight: '#5B7FFF',
          orange: '#F26B21',
          orangeLight: '#FF8C5A',
          orangeDark: '#D4561A',
        },
        surface: {
          50: '#F8F9FA',
          100: '#F5F6F8',
          200: '#E8ECEF',
          300: '#D1D8DE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
