import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7f4',
          100: '#d9ebe3',
          200: '#b3d7c7',
          300: '#85bda5',
          400: '#5a9d81',
          500: '#3d8165',
          600: '#2d6750',
          700: '#265342',
          800: '#1a4d2e',
          900: '#163d25',
        },
        gold: {
          50: '#fdf8ef',
          100: '#faefd9',
          200: '#f4ddb3',
          300: '#edc583',
          400: '#e4ab5e',
          500: '#d4a853',
          600: '#b8883a',
          700: '#946a31',
          800: '#7a562e',
          900: '#674829',
        },
      },
      fontFamily: {
        display: ['Libre Baskerville', 'Georgia', 'serif'],
        body: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
