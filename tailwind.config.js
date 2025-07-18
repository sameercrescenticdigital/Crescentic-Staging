// tailwind.config.js
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./src/app/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      keyframes: {
        spin: {
          to: {
            transform: "rotate(360deg)",
          },
        },
        border: {
          to: {
            transform: "rotate(360deg)", // same as spin but for border animation
          },
        },
      },
      animation: {
        spin: "spin 17s linear infinite",
        border: "border 4s linear infinite", // 👈 for your animate-border class
      },
    },
  },
  plugins: [],
};
