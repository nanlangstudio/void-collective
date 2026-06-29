import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'grey-950': '#101019',
        'grey-900': '#21212e',
        'grey-800': '#353542',
        'grey-700': '#565666',
        'grey-600': '#727285',
        'grey-500': '#aaaabf',
        'grey-400': '#c7c7d6',
        'grey-300': '#dadae8',
        'grey-200': '#e9e9f5',
        'grey-100': '#fbfbfd',
        'purple-dark': '#2a1547',
        'purple-mid': '#7b3fe4',
        'purple-light': '#c58fff',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'DM Serif Display', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
