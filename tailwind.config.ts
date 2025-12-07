import type { Config } from 'tailwindcss';

/**
 * Tailwind CSS Configuration for HOTEL VR GRAND
 * 
 * Custom color palette uses semantic naming for easy updates.
 * All colors are defined as CSS variables in globals.css and referenced here.
 * To change the color scheme, update the CSS variables in :root
 */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Semantic color tokens - referenced from CSS variables
      colors: {
        // Primary hotel brand color (deep gold/amber)
        hotelPrimary: 'var(--hotel-primary)',
        // Secondary color (dark navy/charcoal)
        hotelSecondary: 'var(--hotel-secondary)',
        // Accent color for CTAs and highlights
        accent: 'var(--accent)',
        // Muted backgrounds and subtle elements
        muted: 'var(--muted)',
        // Primary text color
        text: 'var(--text)',
        // Background color
        bg: 'var(--bg)',
        // Light background variant
        bgLight: 'var(--bg-light)',
        // Border color
        border: 'var(--border)',
      },
      // Typography scale
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      // Spacing tokens
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      // Animation timings
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      // Container sizing
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};

export default config;
