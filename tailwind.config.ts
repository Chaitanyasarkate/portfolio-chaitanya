import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "spotlight-radial":
          "radial-gradient(600px at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(29, 78, 216, 0.15), transparent 80%)",
        "spotlight-teal":
          "radial-gradient(600px at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(45, 212, 191, 0.08), transparent 80%)",
      },
    },
  },
  plugins: [],
};

export default config;
