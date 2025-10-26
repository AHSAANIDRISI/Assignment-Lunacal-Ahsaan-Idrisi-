import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#282C34',
        'dark-card': '#2D323E',
        'dark-hover': '#3A3F47',
        'dark-accent': '#3A404B',
        'text-gray': '#A0A0A0',
        'text-light': '#FFFFFF',
        'border-gray': '#404552',
        'scrollbar': '#606060',
      },
      borderRadius: {
        'custom': '8px',
      },
      boxShadow: {
        'neumorphic': 'inset 3px 3px 7px rgba(0, 0, 0, 0.3), inset -3px -3px 7px rgba(255, 255, 255, 0.05)',
        'neumorphic-reverse': 'inset -3px -3px 7px rgba(0, 0, 0, 0.3), inset 3px 3px 7px rgba(255, 255, 255, 0.05)',
        'soft': '6px 6px 12px rgba(0, 0, 0, 0.4), -2px -2px 8px rgba(255, 255, 255, 0.05)',
      },
    },
  },
  plugins: [],
}
export default config
