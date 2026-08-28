/** @type {import('tailwindcss').Config} */

// somnaryTheme — Clinical Editorial (2026-08-28), tracks the :root token VALUES in
// src/styles/global.css (the source of truth). The design system is token-based; these
// utilities exist only so any Tailwind class cannot silently diverge from the CSS custom
// properties. Grade colours are the clinical green → amber → red evidence scale.
const grade = {
  s: { DEFAULT: '#0E7A4F', tint: '#E3F2EA', anchor: '#0A5A39' },
  a: { DEFAULT: '#2C7A5B', tint: '#E6F1EC', anchor: '#1F5C43' },
  b: { DEFAULT: '#68797F', tint: '#EEF1F5', anchor: '#4E5D63' },
  c: { DEFAULT: '#B04A1F', tint: '#FBE9E0', anchor: '#7A3312' },
  d: { DEFAULT: '#B0651F', tint: '#F7ECD9', anchor: '#7A4612' },
  f: { DEFAULT: '#B3261E', tint: '#FBE4E2', anchor: '#7A1915' },
};

const somnaryTheme = {
  colors: {
    // surfaces (white ground / subtle cool greys)
    paper: '#FFFFFF', surface: '#FFFFFF', stone: '#F7F9FC', mineral: '#EEF2F7',
    // text
    ink: '#0F1B2D', raisin: '#3D4A5C', muted: '#5F6B7A', soft: '#9AA4B1',
    // primary / signal (blue) — links + control interactions
    primary: { DEFAULT: '#1A66F0', deep: '#124ABB', soft: '#E8F0FE' },
    // action (signal blue) — primary CTA
    action: { DEFAULT: '#1A66F0', ink: '#FFFFFF' },
    // secondary accent (evidence green)
    eucalyptus: '#0E7A4F', pistachio: '#E3F2EA',
    // safety (caution amber) — DISTINCT from signal blue
    vermilion: { DEFAULT: '#B04A1F', bg: '#FBE9E0', ink: '#7A3312' },
    // grades
    grade,
    // borders as colour (hairline)
    line: { DEFAULT: 'rgba(15,27,45,0.12)', strong: '#C4CCD8' },
  },
  fontFamily: {
    // "Inter Tight Variable" = @font-face family from the self-hosted variable package (display)
    display: ['"Inter Tight Variable"', '"Inter Tight"', '"Inter Variable"', 'system-ui', '-apple-system', 'sans-serif'],
    body:    ['"Inter Variable"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
    // JetBrains Mono = doses, percentages, grades, table numerals
    mono:    ['"JetBrains Mono"', 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'monospace'],
  },
  fontSize: {
    display: ['clamp(44px, 6vw, 52px)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '600' }],
    '3xl':   ['clamp(30px, 4.3vw, 36px)', { lineHeight: '1.12', letterSpacing: '-0.02em', fontWeight: '650' }],
    '2xl':   ['26px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '650' }],
    xl:      ['22px', { lineHeight: '1.20', letterSpacing: '-0.01em', fontWeight: '600' }],
    lg:      ['17px', { lineHeight: '1.60', fontWeight: '500' }],
    md:      ['16px', { lineHeight: '1.60', fontWeight: '400' }],
    base:    ['16px', { lineHeight: '1.60', fontWeight: '400' }],
    sm:      ['14px', { lineHeight: '1.50', fontWeight: '400' }],
    xs:      ['13px', { lineHeight: '1.40', letterSpacing: '0.01em', fontWeight: '500' }],
  },
  spacing: { 1:'4px',2:'8px',3:'12px',4:'16px',5:'20px',6:'24px',7:'32px',8:'40px',9:'56px',10:'80px' },
  borderRadius: { xs:'4px', sm:'8px', md:'12px', lg:'16px', pill:'999px' },
  boxShadow: {
    sm:   '0 1px 2px rgba(15,27,45,.05), 0 1px 3px rgba(15,27,45,.06)',
    md:   '0 6px 20px rgba(15,27,45,.06)',
    lift: '0 2px 6px rgba(15,27,45,.08), 0 12px 32px rgba(15,27,45,.14)',
    ring: '0 0 0 2px var(--surface), 0 0 0 4px var(--signal)',
  },
  transitionDuration: { instant:'150ms', fast:'160ms', base:'200ms', slow:'250ms', ambient:'450ms' },
  transitionTimingFunction: {
    settle: 'cubic-bezier(0.22, 0.8, 0.3, 1)',
    soft:   'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  screens: {
    sm: '480px', md: '768px', lg: '1024px', xl: '1440px',
  },
};

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: { extend: somnaryTheme },
  plugins: [],
};
