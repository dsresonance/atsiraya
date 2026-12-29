/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#B86148',
          hover: '#9F4F38',
        },
        offwhite: '#FAF9F5',
        'muted-green': {
          DEFAULT: '#586B50',
          hover: '#46573F',
        },
        'pale-cream': '#F0EDCF',
        'soft-blush': '#F3D8CF',
        'warm-sand': '#E9DFCC',
        'deep-botanical': {
          DEFAULT: '#354A37',
          hover: '#283929',
        },
        'warm-charcoal': '#34352D',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'hero-desktop': ['4.5rem', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'hero-tablet': ['3.375rem', { lineHeight: '1.08', letterSpacing: '-0.015em' }],
        'hero-mobile': ['2.625rem', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'section-desktop': ['3rem', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        'section-mobile': ['2.125rem', { lineHeight: '1.16', letterSpacing: '-0.01em' }],
        secondary: ['2.125rem', { lineHeight: '1.2' }],
        product: ['1.875rem', { lineHeight: '1.2' }],
        eyebrow: ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.2em' }],
      },
      maxWidth: {
        container: '1240px',
      },
      borderRadius: {
        card: '24px',
        'card-lg': '32px',
        'card-sm': '16px',
        arch: '999px 999px 28px 28px',
        pill: '999px',
      },
      boxShadow: {
        sculpture: '0 30px 70px -28px rgba(53, 74, 55, 0.22)',
        soft: '0 14px 40px -18px rgba(52, 53, 45, 0.12)',
        'soft-hover': '0 22px 52px -20px rgba(53, 74, 55, 0.2)',
        subtle: '0 4px 16px -6px rgba(52, 53, 45, 0.08)',
      },
      transitionDuration: {
        DEFAULT: '220ms',
      },
    },
  },
  plugins: [],
};
