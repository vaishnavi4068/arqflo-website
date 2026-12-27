import type { Config } from 'tailwindcss';
import { dsColors, dsFonts, dsRadius, dsShadows, dsSizes } from './design-system/tailwind-theme';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './design-system/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      // the ArqFlo design system (same tokens as the app, design-system/): ds-* classes, and the site's own colour
      // names read the tokens, so nothing on the site carries a typed colour (2026-12-07)
      borderRadius: {
        ...dsRadius,
        lg: 'var(--radius-lg)',
        md: 'var(--radius-md)',
        sm: 'var(--radius-sm)',
      },
      spacing: dsSizes,
      // the design system's type scale as Tailwind sizes (so a heading can step up at md:), sizes and line heights from
      // the density tokens, letter spacing as design-system/styles.css sets each style
      fontSize: {
        'ds-display-lg': ['var(--density-type-display-lg-font-size)', { lineHeight: 'var(--density-type-display-lg-line-height)', letterSpacing: '-3px' }],
        'ds-display-md': ['var(--density-type-display-md-font-size)', { lineHeight: 'var(--density-type-display-md-line-height)', letterSpacing: '-1.5px' }],
        'ds-display-sm': ['var(--density-type-display-sm-font-size)', { lineHeight: 'var(--density-type-display-sm-line-height)', letterSpacing: '-0.5px' }],
        'ds-title-lg': ['var(--density-type-title-lg-font-size)', { lineHeight: 'var(--density-type-title-lg-line-height)', letterSpacing: '-0.5px' }],
        'ds-title-md': ['var(--density-type-title-md-font-size)', { lineHeight: 'var(--density-type-title-md-line-height)' }],
        'ds-title-sm': ['var(--density-type-title-sm-font-size)', { lineHeight: 'var(--density-type-title-sm-line-height)' }],
        'ds-body-1': ['var(--density-type-body-md-font-size)', { lineHeight: 'var(--density-type-body-md-line-height)' }],
        'ds-body-2': ['var(--density-type-body-sm-font-size)', { lineHeight: 'var(--density-type-body-sm-line-height)' }],
        'ds-caption': ['var(--density-type-label-md-font-size)', { lineHeight: 'var(--density-type-label-md-line-height)', letterSpacing: '0.15px' }],
        'ds-overline': ['var(--density-type-label-sm-font-size)', { lineHeight: 'var(--density-type-label-sm-line-height)', letterSpacing: '1px' }],
      },
      boxShadow: dsShadows,
      fontFamily: { ...dsFonts, sans: ['var(--type-font-family)', 'sans-serif'], mono: ['var(--type-font-family-mono)', 'monospace'] },
      colors: {
        ...dsColors,
        background: 'var(--color-background-default)',
        foreground: 'var(--color-text-primary)',
        card: { DEFAULT: 'var(--color-background-paper-elevation-0)', foreground: 'var(--color-text-primary)' },
        popover: { DEFAULT: 'var(--color-background-paper-elevation-4)', foreground: 'var(--color-text-primary)' },
        primary: { DEFAULT: 'var(--color-primary-main)', foreground: 'var(--color-primary-contrast)' },
        secondary: { DEFAULT: 'var(--color-background-paper-elevation-2)', foreground: 'var(--color-text-primary)' },
        muted: { DEFAULT: 'var(--color-background-paper-elevation-1)', foreground: 'var(--color-text-secondary)' },
        accent: { DEFAULT: 'var(--color-action-hover)', foreground: 'var(--color-text-primary)' },
        destructive: { DEFAULT: 'var(--color-error-main)', foreground: 'var(--color-error-contrast)' },
        border: 'var(--color-divider)',
        input: 'var(--color-divider)',
        ring: 'var(--color-primary-main)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
