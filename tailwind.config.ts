import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background:   "var(--background)",
        foreground:   "var(--foreground)",
        card:         "var(--card)",
        muted:        "var(--muted)",
        accent:       "var(--accent)",
        "accent-dark": "var(--accent-dark)",
        // Brand palette
        teal: {
          400: "#2dd4d4",
          500: "#16c5d0",
          600: "#0fa8b2",
        },
        navy: {
          700: "#1a3457",
          800: "#122547",
          900: "#0b1a32",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-inter)", "monospace"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in":    "fadeIn 0.5s ease-out both",
        "counter":    "counter 2.5s ease-out forwards",
        "bar-fill":   "barFill 2.5s ease-out forwards",
        "ping-slow":  "ping 2s cubic-bezier(0,0,0.2,1) infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)"    },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        barFill: {
          "0%":   { width: "0%"   },
          "100%": { width: "100%" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
