/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        ivory: {
          DEFAULT: '#FBF9F5',
          50: '#FFFFFF',
          100: '#FBF9F5',
          200: '#F2EEE6',
        },
        ink: {
          DEFAULT: '#152524',
          700: '#1E3230',
          500: '#3C5654',
          300: '#7C918F',
        },
        teal: {
          50: '#EAF4F3',
          100: '#CFE6E4',
          400: '#1B7A78',
          500: '#0E5F5D',
          600: '#0A4A48',
          700: '#0F1C1B',
          800: '#0B1615',
          900: '#081110',
        },
        coral: {
          100: '#FFE1D6',
          400: '#FF8A6E',
          500: '#FF6B4A',
          600: '#E85535',
        },
        gold: {
          200: '#FBE7A8',
          400: '#F0B93B',
          500: '#D99E1E',
        },
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(21, 37, 36, 0.06), 0 12px 32px -8px rgba(21, 37, 36, 0.10)',
        lift: '0 8px 16px rgba(21, 37, 36, 0.08), 0 24px 48px -12px rgba(21, 37, 36, 0.18)',
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 8px 30px rgba(14, 95, 93, 0.35)',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '50%': { transform: 'translate(20px, -18px) rotate(6deg)' },
        },
        driftSlow: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(-24px, 16px)' },
        },
        dash: {
          to: { strokeDashoffset: -24 },
        },
      },
      animation: {
        drift: 'drift 14s ease-in-out infinite',
        driftSlow: 'driftSlow 20s ease-in-out infinite',
        dash: 'dash 1.4s linear infinite',
      },
    },
  },
  plugins: [],
}
