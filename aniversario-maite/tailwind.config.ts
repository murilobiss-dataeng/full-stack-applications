import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff7fa',
          100: '#ffeaf2',
          200: '#ffd0e3',
          300: '#f9a8c7',
          400: '#f472a8',
          500: '#e85a92',
        },
        lilac: {
          50: '#f8f5ff',
          100: '#efe8ff',
          200: '#ddd0ff',
          300: '#c4b0f5',
          400: '#a78bdb',
          500: '#8b6cc4',
        },
        gold: {
          300: '#f0d58a',
          400: '#e2be5a',
          500: '#c9a227',
          600: '#a8841a',
        },
        ink: {
          600: '#5c4a5a',
          700: '#4a3a48',
          800: '#372b36',
          900: '#2a1f29',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(232, 90, 146, 0.12)',
        card: '0 8px 28px rgba(74, 58, 72, 0.08)',
        glow: '0 0 0 4px rgba(240, 213, 138, 0.35)',
      },
      backgroundImage: {
        party:
          'radial-gradient(ellipse at 15% 10%, rgba(255,208,227,0.7), transparent 45%), radial-gradient(ellipse at 85% 0%, rgba(221,208,255,0.55), transparent 40%), radial-gradient(ellipse at 50% 100%, rgba(240,213,138,0.2), transparent 45%), linear-gradient(180deg, #fff7fa 0%, #f8f5ff 45%, #fff7fa 100%)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        twinkle: 'twinkle 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
