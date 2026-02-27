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
        navy: '#0D1F3C',
        orange: '#E85D04',
        cream: '#F0EFE8',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Courier New"', 'monospace'],
      },
      backgroundImage: {
        'blueprint-grid': `
          linear-gradient(rgba(13,31,60,0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(13,31,60,0.07) 1px, transparent 1px),
          linear-gradient(rgba(13,31,60,0.13) 1px, transparent 1px),
          linear-gradient(90deg, rgba(13,31,60,0.13) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'blueprint': '20px 20px, 20px 20px, 100px 100px, 100px 100px',
      },
    },
  },
  plugins: [],
};

export default config;
