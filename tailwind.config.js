// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff6f6",
          100: "#ffecec",
          500: "#E11D48", // red accent
        },
        bg: "#0b0b0b",
        muted: "#9a9a9a",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px rgba(0,0,0,0.6)",
        glow: "0 8px 40px rgba(225,29,72,0.14)",
      },
    },
  },
  plugins: [],
};
