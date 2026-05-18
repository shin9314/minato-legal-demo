import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/pages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#17324D",
        beige: "#F6F3EE",
        gold: "#B99A5B",
      },
      fontFamily: {
        sans: ["Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
      },
    },
  },
  plugins: [],
};

export default config;
