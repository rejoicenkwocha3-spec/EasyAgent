import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FCFAF5", ink: "#0F1E2E", "ink-2": "#2E3B48", moon: "#F3EEE4",
        muted: "#645E57", gold: { 1: "#F7B844", 2: "#C68809" }, night: "#0F1E2E", brand: "#1E63D6",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "Inter", "system-ui", "sans-serif"],
        serif: ["'Newsreader Variable'", "Newsreader", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,30,46,.04), 0 12px 32px -12px rgba(15,30,46,.12)",
        pill: "0 6px 18px -6px rgba(15,30,46,.45)",
      },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
} satisfies Config;
