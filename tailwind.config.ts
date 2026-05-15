import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        lilac: {
          50: "#F8F6FC",
          100: "#EBDDFF",
          300: "#CDAEFF",
          400: "#B58AF8",
          500: "#A06CF4",
          600: "#8A5CF6",
          700: "#6F42E8"
        },
        ink: {
          900: "#2A2238",
          600: "#6B6380"
        },
        soft: {
          100: "#F8F6FC",
          200: "#E9E5F2"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 22px 80px rgba(138, 92, 246, 0.22)",
        soft: "0 24px 60px rgba(42, 34, 56, 0.10)",
        card: "0 18px 40px rgba(111, 66, 232, 0.12)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(181, 138, 248, 0.34), transparent 34%), radial-gradient(circle at 80% 20%, rgba(138, 92, 246, 0.18), transparent 28%)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};

export default config;
