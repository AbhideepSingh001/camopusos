import type { Config } from "tailwindcss";

// Color tokens copied exactly from docs/06_UI_DESIGN_SYSTEM.md — do not
// hand-add hex values anywhere else in the app. If a screen needs a color
// this palette doesn't have, that's a design-system conversation, not a
// one-off Tailwind arbitrary value.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#4f46e5",
          600: "#4338ca",
          700: "#3730a3",
        },
        neutral: {
          50: "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          400: "#a1a1aa",
          600: "#52525b",
          800: "#27272a",
          900: "#18181b",
        },
        success: { 100: "#dcfce7", 500: "#22c55e" },
        warning: { 100: "#fef3c7", 500: "#f59e0b" },
        danger: { 100: "#fee2e2", 500: "#ef4444" },
      },
    },
  },
  plugins: [],
} satisfies Config;