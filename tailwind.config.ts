import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0C",
        charcoal: "#111115",
        card: {
          DEFAULT: "#18181D",
          hover: "#1F1F27",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          hover: "rgba(255, 255, 255, 0.18)",
          accent: "rgba(245, 158, 11, 0.35)",
        },
        typography: {
          primary: "#F4F4F6",
          secondary: "#9CA3AF",
          muted: "#6B7280",
        },
        accent: {
          DEFAULT: "#F59E0B",
          gold: "#E5A93C",
          crimson: "#D97706",
          glow: "rgba(245, 158, 11, 0.15)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "editorial-glow": "0 0 25px -5px rgba(245, 158, 11, 0.12)",
        "card-glow": "0 10px 30px -10px rgba(0, 0, 0, 0.7)",
      },
      backgroundImage: {
        "cinema-gradient": "radial-gradient(ellipse at 50% 0%, rgba(245, 158, 11, 0.07) 0%, rgba(10, 10, 12, 0) 70%)",
        "mesh-pattern": "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.04) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
