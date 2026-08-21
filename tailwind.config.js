/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#061018",
          900: "#0B1F3A",
          800: "#122C4A",
          700: "#1A3A5C",
          600: "#2A4F75",
          500: "#3D6A94",
        },
        gold: {
          200: "#F3E5B5",
          300: "#E8C547",
          400: "#D4AF37",
          500: "#C9A227",
          600: "#A6851C",
          700: "#8B6914",
        },
        cream: {
          50: "#FBF8F1",
          100: "#F6F1E8",
          200: "#EDE6D9",
          300: "#D9CFBE",
        },
        ink: "#0E1726",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 10px 40px -12px rgba(201, 162, 39, 0.45)",
      },
    },
  },
  plugins: [],
};
