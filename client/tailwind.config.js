/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#0A0A0F",
          50: "#F5F5F7",
          100: "#E8E8ED",
          200: "#C8C8D4",
          300: "#9898AA",
          400: "#606070",
          500: "#404050",
          600: "#2A2A36",
          700: "#1A1A24",
          800: "#10101A",
          900: "#0A0A0F",
        },
        signal: {
          DEFAULT: "#FF4D1C",
          light: "#FF6B42",
          dark: "#CC3E17",
        },
        pulse: {
          DEFAULT: "#00D9A6",
          light: "#33E0B8",
          dark: "#00B88D",
        },
        gold: {
          DEFAULT: "#F0C040",
          light: "#F5D060",
          dark: "#C8A030",
        },
      },
      animation: {
        "slide-in": "slideIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-up": "fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pulse-dot": "pulseDot 1.5s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "ticker": "ticker 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
      keyframes: {
        slideIn: {
          "0%": { opacity: "0", transform: "translateY(-16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.8)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(0, 217, 166, 0.3)" },
          "100%": { boxShadow: "0 0 20px rgba(0, 217, 166, 0.6)" },
        },
        ticker: {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
