import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        'plur-pink': '#ff0080',
        'plur-purple': '#8b5cf6',
        'notso-red': '#ef4444',
        
        // Neutral palette
        ink: '#000000',
        surface: '#111111',
        'surface-elevated': '#1a1a1a',
        'surface-hover': '#222222',
        border: '#333333',
        'border-light': '#555555',
        
        // Text colors
        'text-primary': '#ffffff',
        'text-secondary': '#cccccc',
        'text-tertiary': '#888888',
        'text-disabled': '#555555',
        
        // Status colors
        success: '#00ff88',
        warning: '#ffaa00',
        error: '#ff4444',
        info: '#00aaff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
        'modal': '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
        'neon-plur': '0 0 20px rgba(255, 0, 128, 0.3), 0 0 40px rgba(255, 0, 128, 0.1)',
        'neon-purple': '0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.1)',
        'neon-notso': '0 0 20px rgba(239, 68, 68, 0.3), 0 0 40px rgba(239, 68, 68, 0.1)',
      },
    },
  },
  plugins: [],
}

export default config