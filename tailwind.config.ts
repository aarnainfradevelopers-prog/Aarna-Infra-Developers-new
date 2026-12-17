import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Corporate brand palette
        maroon:   { DEFAULT: '#731D30', light: '#8B2642', dark: '#5A1726' },
        sage:     { DEFAULT: '#C9DCC4', light: '#D9E8D5', dark: '#B3C9AD' },
        gold:     { DEFAULT: '#C9DCC4', light: '#D9E8D5', dark: '#B3C9AD' }, // Legacy alias for sage
        ivory:    { DEFAULT: '#F9F6EF', light: '#FDFCF9', dark: '#F3EFE5' },
        pearl:    '#FFFFFF',
        
        // Legacy compatibility
        brand:    { DEFAULT: '#731D30', dark: '#5A1726' },
        accent:   { DEFAULT: '#B59054', dark: '#9B7745' },
        ink:      '#000000',
        body:     '#333333',
        light:    '#F9F6EF',
        muted:    '#6B7280',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif:   ['Lora', 'Georgia', 'serif'],
        display: ['Lora', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        btn: '0 2px 4px rgba(115,29,48,.2), 0 7px 13px -3px rgba(115,29,48,.15)',
        card: '0 4px 20px rgba(0,0,0,.08)',
        elevated: '0 10px 40px rgba(115,29,48,.12)',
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