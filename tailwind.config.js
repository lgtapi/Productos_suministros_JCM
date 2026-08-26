/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        asphalt: {
          DEFAULT: "#14171A",
          light: "#1D2126",
        },
        steel: {
          DEFAULT: "#2A2F35",
          light: "#3A414A",
          text: "#C7CCD1",
        },
        ink: "#F5F6F7",
        rider: {
          orange: "#FF5A1F",
          yellow: "#FFC93C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      backgroundImage: {
        "speed-lines":
          "repeating-linear-gradient(115deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 2px, transparent 2px, transparent 34px)",
      },
    },
  },
  plugins: [],
};
