import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#020617',
        },
        'sharded-primary': '#47f0ff',
        'sharded-secondary': '#7529ff',
        'sharded-accent': '#11f99c',
      },
      fontFamily: {
        sans: ['"Satoshi Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Satoshi Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-radial':
          'radial-gradient(circle at center, rgba(255,255,255,0.16) 0, rgba(255,255,255,0.08) 25%, rgba(16,10,37,0.45) 60%, rgba(8,4,20,0.9) 100%)',
      },
      boxShadow: {
        glow: '0 0 60px rgba(71, 240, 255, 0.3)',
        'glow-soft': '0 0 40px rgba(17, 249, 156, 0.25)',
      },
      backdropBlur: {
        ultra: '28px',
      },
      dropShadow: {
        neon: ['0 0 25px rgba(71, 240, 255, 0.54)'],
      },
    },
  },
  plugins: [],
} satisfies Config;
