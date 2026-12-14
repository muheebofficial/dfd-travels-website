import type { Config } from "tailwindcss";

// Brand tokens sampled from the DFD seal and business card:
// deep navy lettering, antique-gold ring, sky-blue card background.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2fb", 100: "#d9e2f5", 200: "#b3c4ea", 300: "#7f9ad8", 400: "#4d6fc2",
          500: "#2a4ea3", 600: "#1b3a82", 700: "#122c68", 800: "#0b2358", 900: "#081735", 950: "#050f26",
        },
        gold: {
          50: "#fbf6ea", 100: "#f4e8c7", 200: "#e9d08f", 300: "#dcb862", 400: "#cfa44a",
          500: "#b8893f", 600: "#9a6f31", 700: "#785526", 800: "#5a401f", 900: "#3d2b16",
        },
        sky: { brand: "#8fd9f6", soft: "#e8f7fd" },
      },
      fontFamily: {
        display: ["'Fraunces Variable'", "Georgia", "serif"],
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(8,23,53,.06), 0 8px 24px -8px rgba(8,23,53,.18)",
        gold: "0 8px 24px -8px rgba(184,137,63,.55)",
      },
    },
  },
  plugins: [],
};
export default config;
