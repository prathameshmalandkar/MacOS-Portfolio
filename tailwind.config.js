/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#04060a',
          900: '#080c12',
          800: '#0d1117',
          700: '#111820',
          600: '#161f2b',
          500: '#1c2733',
        },
        matrix: {
          50:  '#e6fff3',
          100: '#b3ffe0',
          200: '#66ffbf',
          300: '#00ff99',
          400: '#00ff88',
          500: '#00e077',
          600: '#00b35f',
          700: '#008047',
          800: '#004d2b',
          900: '#001a0e',
        },
        cyber: {
          400: '#00e5ff',
          500: '#00bcd4',
          600: '#0097a7',
        },
        terminal: {
          green: '#00ff88',
          dim:   '#4a9e6b',
          muted: '#2d5c40',
          bg:    '#000a04',
        },
        traffic: {
          red:    '#ff5f57',
          yellow: '#ffbd2e',
          green:  '#28c840',
        },
      },
      fontFamily: {
        mono:    ['JetBrains Mono', 'monospace'],
        sans:    ['Outfit', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        window: '12px',
        card:   '10px',
        badge:  '999px',
      },
      backdropBlur: {
        xs:     '4px',
        window: '24px',
        dock:   '32px',
      },
      boxShadow: {
        window:        '0 32px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,255,136,0.05)',
        'window-active': '0 32px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,255,136,0.15)',
        'neon-sm':     '0 0 10px rgba(0,255,136,0.3)',
        'neon-md':     '0 0 20px rgba(0,255,136,0.4)',
        'neon-lg':     '0 0 40px rgba(0,255,136,0.3)',
        card:          '0 8px 32px rgba(0,0,0,0.4)',
      },
      animation: {
        blink:       'blink 1s step-end infinite',
        float:       'starFloat 60s linear infinite',
        'pulse-slow': 'desktopPulse 20s ease-in-out infinite alternate',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
