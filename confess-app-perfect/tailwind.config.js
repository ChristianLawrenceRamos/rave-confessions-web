/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6D28D9',
        background: '#FAFAFB',
        surface: '#FFFFFF',
        'text-primary': '#111827',
        'text-secondary': '#6B7280',
        success: '#16A34A',
        danger: '#DC2626',
        'demon-start': '#0B0217',
        'demon-end': '#000000',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      minHeight: {
        'touch': '44px',
      },
      backgroundImage: {
        'demon-gradient': 'linear-gradient(180deg, #0B0217 0%, #000000 100%)',
        'logo-gradient': 'linear-gradient(135deg, #6D28D9 0%, #9333EA 100%)',
      },
    },
  },
  plugins: [],
}
