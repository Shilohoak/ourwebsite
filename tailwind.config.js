/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#3e5e49",
          "green-dark": "#2d4535",
          "green-light": "#517a60",
          cream: "#f4eee7",
          mint: "#eafdf0",
          peach: "#ffbc7d",
          dark: "#1b1f29",
          slate: "#434856",
          gray: "#f8f9fa",
          border: "#e2e8f0",
        },
      },
      fontFamily: {
        serif: ["var(--font-rufina)", "Georgia", "serif"],
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
