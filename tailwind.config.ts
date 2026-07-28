import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        cyworld: ["DungGeunMo", "sans-serif"],
        neo: ["NeoDunggeunmo", "sans-serif"],
      },
      animation: {
        "rotate-album": "rotateAlbum 5s linear infinite",
      },
      keyframes: {
        rotateAlbum: {
          from: {
            transform: "rotate(0deg)",
          },
          to: {
            transform: "rotate(360deg)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
