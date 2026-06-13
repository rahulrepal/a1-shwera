import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        champagne: "#D4B483",
        gold: "#C9A227",
        charcoal: "#1A1A1A",
        ivory: "#F8F5EF",
        mist: "#EDE7DD",
        graphite: "#2F3133",
        sage: "#7C8A78",
        wine: "#6F4E57"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: {
        luxe: "0 24px 80px rgba(26, 26, 26, 0.12)",
        soft: "0 14px 44px rgba(26, 26, 26, 0.08)"
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, rgba(201,162,39,0), rgba(201,162,39,0.7), rgba(201,162,39,0))"
      }
    }
  },
  plugins: []
};

export default config;
