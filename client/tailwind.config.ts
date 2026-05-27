import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './client/**/*.{js,ts,jsx,tsx,mdx}',
    './client/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './client/components/**/*.{js,ts,jsx,tsx,mdx}',
    './client/layouts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'hsl(var(--bg))',
          surface: 'hsl(var(--surface))'
        },
        stroke: 'hsl(var(--stroke))',
        text: {
          primary: 'hsl(var(--text-primary))',
          secondary: 'hsl(var(--text-secondary))',
          tertiary: 'hsl(var(--text-tertiary))'
        },
        brand: {
          DEFAULT: 'hsl(var(--brand))'
        },
        success: 'hsl(var(--success))',
        danger: 'hsl(var(--danger))'
      },
      borderRadius: {
        '2xl': '1.25rem',
        'xl': '1rem',
        'md': '0.75rem',
        'sm': '0.5rem'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'candle-flicker': 'candle-flicker 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-subtle': 'bounceSubtle 0.6s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'fab': '0 4px 12px rgba(0, 0, 0, 0.15)',
        'fab-hover': '0 6px 16px rgba(0, 0, 0, 0.2)',
      }
    },
  },
  plugins: [],
}

export default config
