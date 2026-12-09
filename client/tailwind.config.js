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
        portfolio: {
          bg: "#F6F5F2",
          surface: "#FFFFFF",
          border: "#E4E2DD",
          ink: {
            primary: "#18181B",
            muted: "#52525B",
          },
          accent: {
            DEFAULT: "#1F6F54",
            hover: "#185842",
            soft: "#E6F2EE",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
