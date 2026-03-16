import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "patriot-red": "#BF0A30",
        "patriot-blue": "#002868",
        "patriot-navy": "#001233",
        "gold": "#C9A84C",
        "cream": "#F8F6F0",
        "dark": "#0A0A0A",
        "grey-900": "#1A1A1A",
        "grey-800": "#2A2A2A",
        "grey-700": "#333333",
        "grey-600": "#666666",
        "grey-400": "#999999",
      },
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
      },
      animation: {
        "hero-zoom": "heroZoom 20s ease-out forwards",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "expand-line": "expandLine 1.2s ease-out forwards",
        "count-up": "countUp 2s ease-out forwards",
      },
      keyframes: {
        heroZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        expandLine: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
