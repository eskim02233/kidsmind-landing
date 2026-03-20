import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "pastel-pink": "#FFD6E0",
        "pastel-blue": "#C8E6FF",
        "pastel-yellow": "#FFF3C8",
        "deep-navy": "#1A2744",
        "deep-navy-light": "#243352",
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
