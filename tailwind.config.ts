import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#09010e",
        ink: "#010108",
        grape: "#5d3f92",
        plasma: "#b936f5",
        orchid: "#c64c85",
        rose: "#eb4468",
        starlight: "#f4f9fe"
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        brand: ["IM Fell Great Primer SC", "serif"],
        oswald: ["Oswald", "sans-serif"],
        roboto: ["Roboto", "sans-serif"]
      },
      boxShadow: {
        figma: "14px 31px 38px rgba(24, 23, 55, 0.58)",
        glow: "0 24px 80px rgba(185, 54, 245, 0.25)"
      },
      backgroundImage: {
        "vr-page": "linear-gradient(180deg, #010208 16.4%, #010206 20.5%, #040008 24.8%, #010101 30.5%, #010101 100%)",
        "pink-cta": "linear-gradient(114deg, #b936f5 21.45%, #c64c85 100%)",
        "glass-panel": "linear-gradient(180deg, rgba(170, 20, 240, 0.42) 0%, rgba(203, 143, 232, 0.18) 42.6%, rgba(151, 60, 68, 0.06) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
