/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandBg: '#050508',
        brandCard: '#0f0f15',
        brandCardHover: '#181824',
        brandPrimary: '#00f0ff', // Electric blue
        brandPrimaryDark: '#0066ff',
        brandSecondary: '#b026ff', // Purple neon
        brandSecondaryDark: '#7000ff',
        brandText: '#ffffff',
        brandTextMuted: '#9ca3af',
        brandBorder: '#1f1f2e',
        brandBorderHover: '#2d2d3f',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(0, 240, 255, 0.35)',
        'glow-purple': '0 0 20px rgba(176, 38, 255, 0.35)',
        'glow-combined': '0 0 25px rgba(0, 240, 255, 0.2), 0 0 25px rgba(176, 38, 255, 0.2)',
        'glow-sm': '0 0 10px rgba(0, 240, 255, 0.15)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [],
}
