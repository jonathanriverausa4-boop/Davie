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
        primary: {
          DEFAULT: "#D62828",
          dark: "#A81F1F",
          light: "#E85555",
        },
        secondary: {
          DEFAULT: "#F77F00",
          dark: "#D66E00",
          light: "#FF9A33",
        },
        accent: {
          DEFAULT: "#FCBF49",
          dark: "#E8A932",
          light: "#FDD37E",
        },
        cream: "#FFF8F0",
        dark: {
          DEFAULT: "#2B2D42",
          light: "#3D3F5C",
        },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-montserrat)", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(43,45,66,0.92) 0%, rgba(214,40,40,0.85) 55%, rgba(247,127,0,0.8) 100%)",
        "flame-gradient": "linear-gradient(90deg, #D62828 0%, #F77F00 50%, #FCBF49 100%)",
        "card-gradient": "linear-gradient(160deg, #FFFFFF 0%, #FFF8F0 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 1.5s infinite",
        sizzle: "sizzle 1.8s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
        "fade-up": "fade-up 0.8s ease forwards",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        sizzle: {
          "0%, 100%": { transform: "scale(1) rotate(0deg)" },
          "25%": { transform: "scale(1.02) rotate(-0.5deg)" },
          "75%": { transform: "scale(1.02) rotate(0.5deg)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        glow: "0 0 40px rgba(214,40,40,0.35)",
        card: "0 10px 30px -10px rgba(43,45,66,0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
