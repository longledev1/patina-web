/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pure-white': '#FFFFFF',
        'pure-black': '#000000',
        'off-white': '#F9F9F9',
        'studio-gray': '#F7F7F7',
        'hairline': '#E5E5E5',
        'dark-border': '#1A1A1A',
        'muted-text': '#737373',
        background: 'var(--background, #FFFFFF)',
        foreground: 'var(--foreground, #000000)',
        border: 'var(--border, #E5E5E5)',
        card: {
          DEFAULT: 'var(--card, #FFFFFF)',
          foreground: 'var(--card-foreground, #000000)',
        },
        muted: {
          DEFAULT: 'var(--muted, #F5F5F5)',
          foreground: 'var(--muted-foreground, #737373)',
        },
        ring: 'var(--ring, #000000)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        logo: ['"Cormorant Garamond"', 'serif'],
        mono: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.15em',
        luxury: '0.2em',
        spacious: '0.25em',
        monumental: '0.35em',
      },
      maxWidth: {
        luxury: '1750px',
        editorial: '56rem', // 896px = max-w-4xl
      },
      borderRadius: {
        DEFAULT: '0px',
        none: '0px',
        sm: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '0px',
      },
      boxShadow: {
        'luxury-dropdown': '0 16px 36px rgba(0, 0, 0, 0.12)',
        'glow-white': '0 0 10px rgba(255, 255, 255, 0.7)',
        'tag-dark': '0 4px 10px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
}
