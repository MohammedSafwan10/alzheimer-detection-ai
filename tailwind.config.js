/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neuro: {
          25: '#f0f9ff',
          50: '#e0f2fe',
          100: '#bae6fd',
          200: '#7dd3fc',
          300: '#38bdf8',
          400: '#0ea5e9',
          500: '#0284c7',
          600: '#0369a1',
          700: '#075985',
          800: '#0c4a6e',
          900: '#082f49',
        },
        cognitive: {
          50: '#fef3f2',
          100: '#fee5e2',
          200: '#fecfca',
          300: '#fdaca5',
          400: '#fb8079',
          500: '#f25449',
          600: '#df3023',
          700: '#bc2418',
          800: '#9c2117',
          900: '#81211b',
        },
        clarity: '#14b8a6',
        mint: '#10b981',
        deepBlue: '#1e40af',
        slateInk: '#0f172a',
        softGray: '#f8fafc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        neuro: '0 24px 48px -12px rgba(14, 165, 233, 0.25)',
        soft: '0 4px 24px -4px rgba(15, 23, 42, 0.08)',
        intense: '0 32px 64px -24px rgba(15, 23, 42, 0.3)',
      },
      backgroundImage: {
        'brain-gradient': 'radial-gradient(circle at 30% 20%, rgba(14, 165, 233, 0.15), rgba(240, 249, 255, 0.95)), linear-gradient(135deg, rgba(14, 165, 233, 0.08), rgba(20, 184, 166, 0.08))',
        'severity-gradient': 'linear-gradient(135deg, #10b981 0%, #f59e0b 50%, #ef4444 100%)',
        'cognitive-flow': 'linear-gradient(120deg, rgba(14, 165, 233, 0.2), rgba(223, 48, 35, 0.2))',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
