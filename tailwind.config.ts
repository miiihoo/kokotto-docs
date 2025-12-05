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
        'pastel-sky': '#B8E6E6',
        'pastel-pink': '#FFD6E8',
        'pastel-lemon': '#FFF9C4',
        'pastel-lavender': '#E6D5F7',
        'pastel-mint': '#D4F4DD',
        'default-gray': '#F5F5F5',
        'text-gray': '#333333',
        'border-gray': '#E0E0E0',
        'error-red': '#FFB3BA',
        'success-green': '#BAFFC9',
      },
      fontFamily: {
        sans: ['var(--font-noto-sans)', 'sans-serif'],
        rounded: ['var(--font-m-plus-rounded)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config






