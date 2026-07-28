import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0C1225",
          mid: "#1E293B",
          light: "#1E2F58",
        },
        orange: {
          DEFAULT: "#FF3E13",
          dark: "#D03D15",
        },
        warm: {
          bg: "#F8F7F4",
          border: "#E5E3DF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
