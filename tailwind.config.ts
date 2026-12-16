import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcdaff",
          300: "#8ec2ff",
          400: "#599fff",
          500: "#3478f6",
          600: "#1f5ce0",
          700: "#1a49b5",
          800: "#1a3f8f",
          900: "#1a3771",
          950: "#0f1f44",
        },
        accent: {
          500: "#d4a73a",
          600: "#b8892a",
          // Text-on-white shade: 600 is only ~3:1 on white, below WCAG AA for small text.
          700: "#8a6516",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "1400px",
      },
    },
  },
  plugins: [],
};

export default config;
