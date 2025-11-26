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
        lagoon: {
          50: "#e0f9ff",
          100: "#b3edff",
          200: "#7ddbf7",
          300: "#42c3ea",
          400: "#15addc",
          500: "#0094c2",
          600: "#00739b",
          700: "#005973",
          800: "#034961",
          900: "#063f52",
        },
        dune: {
          100: "#f8f4ec",
          200: "#f1e4ca",
          300: "#ead3a4",
          400: "#dfb471",
        },
      },
      fontFamily: {
        display: ["var(--font-sans)", "Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        tide: "0 25px 50px -20px rgba(15, 118, 110, 0.35)",
        lagoon: "0 35px 65px -25px rgba(56, 189, 248, 0.45)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
