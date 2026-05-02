import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0b",
        elev: "#111114",
        card: "#15151a",
        line: "#1f1f26",
        "line-soft": "#2a2a33",
        ink: "#f5f1ea",
        "ink-dim": "#9a958c",
        "ink-faint": "#5a564f",
        accent: "#7EBEC5",
        "accent-warm": "#c9a96e",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      letterSpacing: {
        tighter: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
