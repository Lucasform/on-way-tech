/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutros (slate) via CSS vars. Dark-first; tema claro inverte a rampa
        // (ver index.css). Mesma estratégia do OnWay Design System.
        slate: {
          50: 'rgb(var(--s-50) / <alpha-value>)',
          100: 'rgb(var(--s-100) / <alpha-value>)',
          200: 'rgb(var(--s-200) / <alpha-value>)',
          300: 'rgb(var(--s-300) / <alpha-value>)',
          400: 'rgb(var(--s-400) / <alpha-value>)',
          500: 'rgb(var(--s-500) / <alpha-value>)',
          600: 'rgb(var(--s-600) / <alpha-value>)',
          700: 'rgb(var(--s-700) / <alpha-value>)',
          800: 'rgb(var(--s-800) / <alpha-value>)',
          900: 'rgb(var(--s-900) / <alpha-value>)',
          950: 'rgb(var(--s-950) / <alpha-value>)',
        },
        // Brand On Way: azul royal/azure (as barras do logo, do claro ao profundo).
        brand: {
          50: 'rgb(239 246 255 / <alpha-value>)',
          100: 'rgb(219 234 254 / <alpha-value>)',
          200: 'rgb(191 219 254 / <alpha-value>)',
          300: 'rgb(147 197 253 / <alpha-value>)',
          400: 'rgb(96 165 250 / <alpha-value>)',
          500: 'rgb(59 130 246 / <alpha-value>)',
          600: 'rgb(37 99 235 / <alpha-value>)',
          700: 'rgb(29 78 216 / <alpha-value>)',
          800: 'rgb(30 64 175 / <alpha-value>)',
          900: 'rgb(30 58 138 / <alpha-value>)',
          950: 'rgb(23 37 84 / <alpha-value>)',
        },
        // Accent azul-céu (a barra mais clara do símbolo) para destaques e gradientes.
        accent: {
          50: 'rgb(240 249 255 / <alpha-value>)',
          100: 'rgb(224 242 254 / <alpha-value>)',
          200: 'rgb(186 230 253 / <alpha-value>)',
          300: 'rgb(125 211 252 / <alpha-value>)',
          400: 'rgb(56 189 248 / <alpha-value>)',
          500: 'rgb(14 165 233 / <alpha-value>)',
          600: 'rgb(2 132 199 / <alpha-value>)',
          700: 'rgb(3 105 161 / <alpha-value>)',
          800: 'rgb(7 89 133 / <alpha-value>)',
          900: 'rgb(12 74 110 / <alpha-value>)',
          950: 'rgb(8 47 73 / <alpha-value>)',
        },
      },
      borderRadius: {
        card: '1.25rem',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.8s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
      backgroundImage: {
        'grid-slate':
          'linear-gradient(to right, rgb(var(--s-800) / 0.4) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--s-800) / 0.4) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
