import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0D1B2A", deep: "#080F18", mid: "#112236", soft: "#16294A" },
        gold: { DEFAULT: "#C8A45D", bright: "#D4B575", dim: "#8B6E35" },
        teal: { DEFAULT: "#0A7075", bright: "#0E8E94" },
        ivory: "#F7F3EC",
        sage: "#A8B8A1",
        surface: "#0F1B2E",
        border: "rgba(200,164,93,0.15)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        gold: "0 4px 24px rgba(200,164,93,0.15)",
        teal: "0 4px 24px rgba(10,112,117,0.2)",
        panel: "0 8px 40px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
