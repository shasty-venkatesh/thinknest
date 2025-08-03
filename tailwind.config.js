// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        savate: ["var(--font-savate)"],
        dancingScript: ["var(--font-dancingScript)"],
      },
      colors: {
        primary: {
          DEFAULT: "#22c55e",
          light: "#5EAD95",
          dark: "#15803d",
        },
        secondary: "#F4F3EC",
      },
    },
  },
  plugins: [],
};
