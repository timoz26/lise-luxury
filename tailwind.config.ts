import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#171513",
        sand: "#f6f1eb",
        stone: "#d8cfc6",
        clay: "#c4b3a1",
        mist: "#ebe3da"
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"]
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(23, 21, 19, 0.10)",
        float: "0 32px 100px rgba(23, 21, 19, 0.14)"
      },
      borderRadius: {
        luxury: "2rem"
      },
      maxWidth: {
        editorial: "1600px"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        drift: "drift 8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;