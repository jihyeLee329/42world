import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        cyworld: ["DungGeunMo", "sans-serif"],
        neo: ["NeoDunggeunmo", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
