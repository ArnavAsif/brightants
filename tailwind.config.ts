import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Dark base
        base:     '#1a191c',
        surface:  '#201f23',
        card:     '#252329',
        elevated: '#2c2a32',
        // Brand Blue
        blue: {
          DEFAULT: '#1A56C8',
          dark:    '#0D2B6B',
          mid:     '#1244A0',
          light:   '#4A7DE8',
          pale:    '#8AAFF0',
          dim:     'rgba(26,86,200,0.12)',
          glow:    'rgba(26,86,200,0.25)',
        },
        // Brand Red
        red: {
          DEFAULT: '#E8231A',
          dark:    '#8B1410',
          mid:     '#C01C15',
          light:   '#F04840',
          pale:    '#F78880',
          dim:     'rgba(232,35,26,0.12)',
          glow:    'rgba(232,35,26,0.22)',
        },
        // Text
        text:     '#F0EFFF',
        'text-secondary': '#A8A6B8',
        'text-muted': '#6A6878',
        // Borders
        'border-dim':   'rgba(255,255,255,0.07)',
        'border-light': 'rgba(255,255,255,0.13)',
        // Legacy (kept for admin)
        lime:     '#4A7DE8',
        'lime-dark': '#1A56C8',
        'lime-dim': 'rgba(74,125,232,0.1)',
        purple:   '#8B5CF6',
      },
      fontFamily: {
        heading: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
        body:    ['var(--font-roboto)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-roboto)', 'system-ui', 'sans-serif'],
        display: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
        '3xs': ['0.5625rem', { lineHeight: '0.875rem' }],
      },
      spacing: {
        '18': '4.5rem', '22': '5.5rem', '26': '6.5rem', '30': '7.5rem',
        '34': '8.5rem', '38': '9.5rem', '42': '10.5rem',
      },
      animation: {
        marquee: 'marquee 55s linear infinite',
        float:   'float 6s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in': 'cubic-bezier(0.7, 0, 0.84, 0)',
        'smooth':  'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '400': '400ms', '600': '600ms', '800': '800ms',
      },
    },
  },
  plugins: [],
}
export default config
