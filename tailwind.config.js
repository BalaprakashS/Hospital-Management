/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core clinical-blue palette — named after the brief's own vocabulary
        navy: {
          DEFAULT: '#0B2545',
          light: '#13315C',
        },
        clinical: {
          DEFAULT: '#1E56A0',
          light: '#3E7CB1',
          dark: '#163F76',
        },
        pulse: '#2EC4B6',
        mist: '#F4F8FC',
        alert: '#E63946',
        caution: '#F4A261',
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(11, 37, 69, 0.18)',
        card: '0 4px 20px -4px rgba(30, 86, 160, 0.12)',
      },
      keyframes: {
        pulseLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseLine: 'pulseLine 2.4s ease-out forwards',
        fadeUp: 'fadeUp 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}
