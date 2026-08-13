import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f6fb",
          100: "#e9ebf6",
          200: "#c9cfe8",
          300: "#a3add8",
          400: "#7580c2",
          500: "#5259ab",
          600: "#3f4489",
          700: "#333670",
          800: "#2b2d5c",
          900: "#1e1f3f",
        },
        match: {
          good: "#1a9c6b",   // matched / strong
          warn: "#c98a1a",   // weak / needs attention
          gap: "#c94f4f",    // missing
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
