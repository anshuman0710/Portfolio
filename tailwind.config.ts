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
        obsidian: "#080808",
        "obsidian-soft": "#101010",
        surface: "#151515",
        alabaster: "#EAE7E0",
        stone: "#A5A29D",
        copper: {
          DEFAULT: "#D98564",
          light: "#E6A082",
          dim: "#9F5B41",
        },
        hairline: "rgba(255, 255, 255, 0.13)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ['"Ranade"', "var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ['"Ranade"', "var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "copper-spotlight":
          "radial-gradient(560px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(217, 133, 100, 0.13), transparent 50%)",
      },
      animation: {
        marquee: "marquee 36s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
