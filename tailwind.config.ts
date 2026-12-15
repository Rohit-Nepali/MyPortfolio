import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'washi-paper': '#EADCC9', 'light-parchment': '#F0E5D5', 'muted-sand': '#C8B49A',
        'soft-stone': '#A89B88', 'faded-ink': '#777064', 'ink-brown': '#51483F',
        'deep-charcoal': '#383832', 'muted-pine': '#555B50', 'light-surface': '#EADCC9',
        'light-surface-container-low': '#F0E5D5', 'light-surface-container': '#E2D2BC',
        'light-on-surface': '#383832', 'light-on-surface-variant': '#51483F',
        'light-primary': '#51483F', 'light-on-primary': '#F0E5D5', 'light-secondary': '#555B50',
        'light-on-secondary': '#F0E5D5', 'light-outline': '#A89B88', 'light-outline-variant': '#C8B49A',
        'journey-teal': '#2F6F68', 'journey-teal-soft': '#DCEAE6',
      },
      borderRadius: { none: '0px', sm: '2px', DEFAULT: '4px', md: '6px', full: '9999px' },
      spacing: {
        'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px', 'gutter-lg': '24px',
        'gutter-xl': '32px', section: '64px', 'page-margin': '48px', 'page-margin-mobile': '24px',
        'journey-section': 'clamp(15rem, 30vw, 24rem)',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        headline: ['var(--font-cormorant)', 'serif'], body: ['var(--font-cormorant)', 'serif'], label: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.25px', fontWeight: '400' }],
        'display-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '400' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0.15px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0.2px', fontWeight: '400' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '1.2px', fontWeight: '400' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '1.4px', fontWeight: '400' }],
      },
      transitionDuration: { 'ink-fade': '900ms', 'mist-drift': '1800ms', 'control-hover': '280ms' },
      transitionDelay: { 'ink-fade': '0ms', 'mist-drift': '0ms', 'control-hover': '0ms' },
      transitionTimingFunction: {
        'ink-fade': 'cubic-bezier(0.22, 1, 0.36, 1)', 'mist-drift': 'ease-in-out', 'control-hover': 'ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
