/** @type {import('tailwindcss').Config} */
module.exports = {
  // The admin is light-only; keep OS dark mode from restyling components/ui.
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
      // shadcn-style tokens for components/ui (the post editor). Values live in app/(admin)/admin.css.
      ...Object.fromEntries(
        ['background', 'foreground', 'muted', 'muted-foreground', 'popover', 'popover-foreground', 'accent', 'accent-foreground',
          'primary', 'primary-foreground', 'border', 'input', 'ring', 'destructive'].map((n) => [n, `rgb(var(--ui-${n}) / <alpha-value>)`]),
      ),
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
      boxShadow: { xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)' },
      fontFamily: {
        serif: ["var(--font-rufina)", "Georgia", "serif"],
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [
    // Tailwind 4 name used by components/ui/editor.
    ({ addUtilities }) => addUtilities({ '.outline-hidden': { outline: '2px solid transparent', 'outline-offset': '2px' } }),
  ],
};
