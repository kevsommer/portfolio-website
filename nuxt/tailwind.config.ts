import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'Menlo', 'Monaco', 'Consolas', '"Courier New"', 'monospace'],
      },
      colors: {
        terminal: {
          bg: '#191724',      // Rosé Pine — Base
          surface: '#1f1d2e', // Rosé Pine — Surface
          line: '#26233a',    // Rosé Pine — Overlay
          dim: '#6e6a86',     // Rosé Pine — Muted
          text: '#e0def4',    // Rosé Pine — Text
          cyan: '#eb6f92',    // Rosé Pine — Love (rose)
          purple: '#c4a7e7',  // Rosé Pine — Iris (lavender)
        },
      },
      boxShadow: {
        'cyan-glow': '0 0 20px rgba(235, 111, 146, 0.15), 0 0 40px rgba(235, 111, 146, 0.05)',
        'purple-glow': '0 0 20px rgba(196, 167, 231, 0.15), 0 0 40px rgba(196, 167, 231, 0.05)',
      },
    },
  },
  plugins: [],
} satisfies Config
