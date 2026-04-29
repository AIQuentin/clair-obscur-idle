import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f5efe2",
          100: "#e7dcc1",
          200: "#c9b890",
          300: "#9c8a5e",
          400: "#6c5e3a",
          500: "#3d3623",
          600: "#2a2418",
          700: "#1a1611",
          800: "#0f0d0a",
          900: "#070605",
        },
        gold: {
          DEFAULT: "#c8a45a",
          dim: "#8e7339",
          bright: "#e6c989",
        },
        blood: "#7a1a1a",
        chroma: "#d9b46a",
        lumina: "#9bb6d9",
        fragment: "#c87a7a",
      },
      fontFamily: {
        serif: ["'EB Garamond'", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowPulse: {
          "0%,100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out",
        slowPulse: "slowPulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
