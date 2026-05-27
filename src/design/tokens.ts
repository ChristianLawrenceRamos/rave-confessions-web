// Design System Tokens for Rave Confessions Web UI
// Dark-first theme with high contrast and accessibility focus

export const colors = {
  // Brand colors
  plurPink: '#ff0080',
  plurPurple: '#8b5cf6', 
  notSoRed: '#ef4444',
  
  // Neutral palette
  ink: '#000000',
  surface: '#111111',
  surfaceElevated: '#1a1a1a',
  surfaceHover: '#222222',
  border: '#333333',
  borderLight: '#555555',
  
  // Text colors
  textPrimary: '#ffffff',
  textSecondary: '#cccccc',
  textTertiary: '#888888',
  textDisabled: '#555555',
  
  // Status colors
  success: '#00ff88',
  warning: '#ffaa00',
  error: '#ff4444',
  info: '#00aaff',
  
  // Voting colors
  votePlur: '#ff0080',
  voteNotSo: '#ef4444',
  voteNeutral: '#666666',
  
  // Transparent variants
  plurPinkTransparent: 'rgba(255, 0, 128, 0.1)',
  plurPurpleTransparent: 'rgba(139, 92, 246, 0.1)',
  notSoRedTransparent: 'rgba(239, 68, 68, 0.1)',
  surfaceTransparent: 'rgba(0, 0, 0, 0.8)',
} as const;

export const spacing = {
  px: '1px',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  2.5: '10px',
  3: '12px',
  3.5: '14px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  11: '44px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
  28: '112px',
  32: '128px',
} as const;

export const radius = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  full: '9999px',
} as const;

export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.5)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
  
  // Special effects
  card: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
  modal: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
  neonPlur: '0 0 20px rgba(255, 0, 128, 0.3), 0 0 40px rgba(255, 0, 128, 0.1)',
  neonPurple: '0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.1)',
  neonNotSo: '0 0 20px rgba(239, 68, 68, 0.3), 0 0 40px rgba(239, 68, 68, 0.1)',
} as const;

export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Consolas', 'monospace'],
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
    '6xl': '60px',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
} as const;

// Animation durations
export const animation = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
  },
  easing: {
    linear: 'linear',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// Focus ring styles for accessibility
export const focusRing = {
  default: `focus:outline-none focus:ring-2 focus:ring-${colors.plurPink} focus:ring-offset-2 focus:ring-offset-${colors.ink}`,
  error: `focus:outline-none focus:ring-2 focus:ring-${colors.error} focus:ring-offset-2 focus:ring-offset-${colors.ink}`,
  success: `focus:outline-none focus:ring-2 focus:ring-${colors.success} focus:ring-offset-2 focus:ring-offset-${colors.ink}`,
} as const;

export type ColorName = keyof typeof colors;
export type SpacingKey = keyof typeof spacing;
export type RadiusKey = keyof typeof radius;
export type ShadowKey = keyof typeof shadows;
