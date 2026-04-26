import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#f6f8fc",
        ink: "#182133",
        soft: "#dce5f7",
        accent: "#4f7cff",
        accent2: "#7c5cff"
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(24, 33, 51, 0.2)"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        fadeInUp: "fadeInUp 500ms ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
