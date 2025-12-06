import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'av-bg': '#FFFFFF',
        'av-text': '#020202',
        'av-muted-bg': '#F5F5F5',
        'av-border': '#EAEAEA',
        'av-accent': '#D35027',
        'av-footer-bg': '#0D0D0D',
        'av-footer-text': '#FFFFFF',
      },
      fontFamily: {
        'nav': ['var(--font-nav)'],
        'handwritten': ['var(--font-handwritten)'],
        'serif': ['var(--font-serif)'],
      },
      maxWidth: {
        'content': '1200px',
      },
    },
  },
  plugins: [],
};
export default config;
