import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        solar: {
          orange: "#3F3F46",
          "orange-dark": "#27272A",
          "orange-light": "#D4D4D8",
        },
        sky: {
          blue: "#52525B",
          "blue-dark": "#3F3F46",
          "blue-light": "#E4E4E7",
          clear: "#A1A1AA",
        },
        energy: {
          green: "#D4D4D8",
          "green-dark": "#A1A1AA",
        },
        navy: {
          DEFAULT: "#0A0A0A",
          light: "#171717",
          mid: "#27272A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "scroll-reveal": "scrollReveal 0.8s ease forwards",
        "shimmer": "shimmer 2s linear infinite",
        "fadeInUp": "fadeInUp 0.6s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,255,255,0.08)" },
          "50%": { boxShadow: "0 0 36px rgba(255,255,255,0.16)" },
        },
        scrollReveal: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "sky-gradient": "linear-gradient(180deg, #18181B 0%, #09090B 100%)",
        "hero-gradient": "linear-gradient(180deg, #18181B 0%, #0A0A0A 100%)",
        "solar-gradient": "linear-gradient(135deg, #27272A 0%, #18181B 100%)",
        "card-gradient": "linear-gradient(145deg, #171717 0%, #0A0A0A 100%)",
        "shimmer-gradient": "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)",
      },
      boxShadow: {
        "solar": "0 4px 24px rgba(0,0,0,0.45)",
        "solar-lg": "0 8px 36px rgba(0,0,0,0.6)",
        "card": "0 4px 24px rgba(0,0,0,0.35)",
        "card-hover": "0 12px 48px rgba(0,0,0,0.5)",
        "glow-blue": "0 4px 24px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
