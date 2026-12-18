import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // PRIMARY: Sage Green (Nature, Growth, Trust)
        sage: {
          DEFAULT: '#C9DCC4',
          primary: '#C9DCC4',
          light: '#D9E8D5',
          dark: '#B3C9AD',
          soft: '#E8F3E5',
          text: '#5F7C5A',
        },
        
        // NEUTRAL: Clean & Professional
        ivory: { DEFAULT: '#F9F6EF', light: '#FDFCF9', dark: '#F3EFE5' },
        pearl: '#FFFFFF',
        cloud: '#F3F4F6',
        
        // EARTH TONES: Warm & Trustworthy
        earth: {
          brown: '#8B7355',
          beige: '#D4C5B9',
          stone: '#9CA3AF',
        },
        
        // MAROON: Minimal Use (Critical CTAs Only)
        maroon: { DEFAULT: '#731D30', light: '#8B2642', dark: '#5A1726' },
        
        // Legacy compatibility
        gold: { DEFAULT: '#C9DCC4', light: '#D9E8D5', dark: '#B3C9AD' },
        brand: { DEFAULT: '#731D30', dark: '#5A1726' },
        accent: { DEFAULT: '#C9DCC4', dark: '#B3C9AD' },
        'sage-green': '#C9DCC4',
        
        // Text Colors
        ink: '#000000',
        body: '#333333',
        light: '#F9F6EF',
        muted: '#6B7280',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif:   ['Lora', 'Georgia', 'serif'],
        display: ['Lora', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        btn: '0 2px 4px rgba(201,220,196,.2), 0 7px 13px -3px rgba(201,220,196,.15)',
        card: '0 4px 20px rgba(201,220,196,.2)',
        elevated: '0 10px 40px rgba(201,220,196,.25)',
        natural: '0 4px 20px rgba(201,220,196,.2)',
        sage: '0 0 20px rgba(201,220,196,.4)',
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