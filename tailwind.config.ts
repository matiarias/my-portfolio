import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        lake: {
          ink: "#101923",
          surface: "#1B2836",
          ivory: "#F6F1E9",
          muted: "#BAC6D2",
          peach: "#FFAF8C",
          mist: "#B6C7FA",
        },
      },
    },
  },
  plugins: [],
};

export default config;
