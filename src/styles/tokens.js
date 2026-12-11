/**
 * PATINA High-Fashion Editorial Design Tokens
 * Single Source of Truth for JavaScript & Tailwind
 */

export const TOKENS = {
  colors: {
    pureWhite: '#FFFFFF',
    pureBlack: '#000000',
    offWhite: '#F9F9F9',
    studioGray: '#F7F7F7',
    hairline: '#E5E5E5',
    darkBorder: '#1A1A1A',
    mutedText: '#737373',
  },
  typography: {
    fonts: {
      sans: '"Plus Jakarta Sans", sans-serif',
      serif: '"Cormorant Garamond", serif',
    },
    tracking: {
      editorial: '0.15em',
      luxury: '0.2em',
      spacious: '0.25em',
      monumental: '0.35em',
    },
  },
  layout: {
    maxLuxury: '1750px',
    maxEditorial: '896px',
    sectionPadding: '7rem', // py-28
    sectionPaddingLg: '9rem', // py-36
    headerHeight: '5rem', // h-20
  },
  shadows: {
    luxuryDropdown: '0 16px 36px rgba(0, 0, 0, 0.12)',
    glowWhite: '0 0 10px rgba(255, 255, 255, 0.7)',
    tagDark: '0 4px 10px rgba(0, 0, 0, 0.8)',
  },
  geometry: {
    borderRadius: '0px',
  },
};

export default TOKENS;
