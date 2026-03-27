import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      colors: {
        background: "#345455",
        foreground: "#ffffff",
        "primary-dark": "#345455",
        "primary-teal": "#14b8a6",
        "primary-blue": "#3b82f6",
        "primary-yellow": "#fbbf24",
        "primary-red": "#dc2626",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
        heading: ["PP Eiko", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
