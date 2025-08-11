module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      keyframes: {
        spin: { to: { transform: "rotate(360deg)" } },
        border: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        spin: "spin 17s linear infinite",
        border: "border 4s linear infinite",
      },
    },
  },
  plugins: [],
};
