import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // LIMESTONE & OLIVE PALETTE
        paper: '#fffdfa',
        ivory: '#f5f1e9',
        sage: '#e5e9e0',
        olive: {
          DEFAULT: '#405448',
          dark: '#304237',
        },
        ink: '#28332d',
        muted: '#5c6860',
        bronze: '#aa8961',
        maroon: '#751d32',
        line: '#ddd8ce',
        
        // SEMANTIC ALIASES
        brand: '#405448',
        accent: '#aa8961',

        // LEGACY ALIASES — map older page classes onto the Limestone & Olive palette
        pearl: '#fffdfa',
        forest: {
          DEFAULT: '#405448',
          light: '#5c6f63',
          soft: '#e5e9e0',
          border: '#c9d2c6',
        },
        gold: {
          DEFAULT: '#aa8961',
          light: '#c4b294',
          dark: '#8a6d47',
          soft: '#e9e0d0',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        display: ['Lora', 'Georgia', 'serif'],
        body: ['Manrope', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        btn: '0 2px 8px rgba(64, 84, 72, 0.15)',
        card: '0 4px 16px rgba(0, 0, 0, 0.06)',
        elevated: '0 8px 32px rgba(0, 0, 0, 0.08)',
        bronze: '0 4px 16px rgba(170, 137, 97, 0.2)',
        gold: '0 4px 16px rgba(170, 137, 97, 0.2)',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { transform: 'translateY(20px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;