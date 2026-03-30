import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          bg1: "var(--wahaj-bg-1)",
          bg2: "var(--wahaj-bg-2)",
          bg3: "var(--wahaj-bg-3)",
          card: "var(--wahaj-card)",
          cardHover: "var(--wahaj-card-2)",
          border: "var(--wahaj-border)",
          borderStrong: "var(--wahaj-border-strong)",
          text: "var(--wahaj-text)",
          muted: "var(--wahaj-muted)",
          soft: "var(--wahaj-soft)",
        }
      }
    },
  },
  plugins: [],
};

export default config;
