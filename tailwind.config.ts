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
          orange: "#F97316",
          "orange-dark": "#EA580C",
          "orange-light": "#FED7AA",
        },
        sky: {
          blue: "#0EA5E9",
          "blue-dark": "#0284C7",
          "blue-light": "#BAE6FD",
          clear: "#7DD3FC",
        },
        energy: {
          green: "#22C55E",
          "green-dark": "#16A34A",
        },
        navy: {
          DEFAULT: "#0F172A",
          light: "#1E293B",
          mid: "#334155",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      animation: {
        "cloud-drift-slow": "cloudDrift 60s linear infinite",
        "cloud-drift-medium": "cloudDrift 40s linear infinite",
        "cloud-drift-fast": "cloudDrift 25s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "scroll-reveal": "scrollReveal 0.8s ease forwards",
        "shimmer": "shimmer 2s linear infinite",
        "fadeInUp": "fadeInUp 0.6s ease forwards",
      },
      keyframes: {
        cloudDrift: {
          "0%": { transform: "translateX(-10%)" },
          "100%": { transform: "translateX(110%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(249,115,22,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(249,115,22,0.8)" },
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
        "sky-gradient": "linear-gradient(180deg, #38BDF8 0%, #7DD3FC 40%, #BAE6FD 70%, #E0F2FE 100%)",
        "hero-gradient": "linear-gradient(180deg, #0EA5E9 0%, #38BDF8 30%, #7DD3FC 60%, #BAE6FD 100%)",
        "solar-gradient": "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
        "card-gradient": "linear-gradient(145deg, #1E293B 0%, #0F172A 100%)",
        "shimmer-gradient": "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
      },
      boxShadow: {
        "solar": "0 4px 32px rgba(249,115,22,0.3)",
        "solar-lg": "0 8px 48px rgba(249,115,22,0.4)",
        "card": "0 4px 24px rgba(0,0,0,0.3)",
        "card-hover": "0 12px 48px rgba(0,0,0,0.4)",
        "glow-blue": "0 0 24px rgba(14,165,233,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
