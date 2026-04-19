import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1e7a4d",
          dark: "#155c39",
          light: "#d1f0dd",
        },
      },
    },
  },
  plugins: [],
};

export default config;
