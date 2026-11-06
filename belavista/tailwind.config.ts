import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f4f5f4",
          100: "#e4e7e4",
          200: "#c8cec8",
          300: "#9aa49a",
          400: "#6b776b",
          500: "#4a554a",
          600: "#353e35",
          700: "#272e27",
          800: "#1b211b",
          900: "#121612",
          950: "#0a0c0a",
        },
        sage: {
          300: "#a8b89a",
          400: "#8fa07d",
          500: "#6f8260",
          600: "#556548",
          700: "#414d36",
        },
        clay: {
          400: "#c4a484",
          500: "#b08968",
          600: "#8f6b4c",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        mist: "radial-gradient(ellipse at 20% 0%, rgba(143,160,125,0.18), transparent 55%), radial-gradient(ellipse at 90% 20%, rgba(176,137,104,0.12), transparent 45%), linear-gradient(180deg, #0f130f 0%, #1a211a 40%, #121612 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
