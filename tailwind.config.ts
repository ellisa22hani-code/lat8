import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette — 60 / 30 / 10
        cream: {
          DEFAULT: '#F4EDE0', // soft cream background
          50: '#FBF7F0',
          100: '#F4EDE0',
          200: '#ECE2D0',
          300: '#E0D3BC',
        },
        olive: {
          DEFAULT: '#8B865C', // surface / secondary
          50: '#F5F4ED',
          100: '#E4E2D2',
          400: '#A09A6E',
          500: '#8B865C',
          600: '#706B49',
          700: '#565237',
        },
        terracotta: {
          DEFAULT: '#D87355', // accent / CTA
          400: '#E08A6F',
          500: '#D87355',
          600: '#C25C40',
          700: '#A04A33',
        },
        ink: {
          DEFAULT: '#0F1B36', // deep navy text
          400: '#3A4763',
          500: '#0F1B36',
          600: '#0A1428',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        'float-slow': 'floatSlow 14s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
