import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F4",
        ink: "#1A1A18",
        muted: "#6B6860",
        rule: "#E5E1D8",
        blue: "#2563EB",
        red: "#DC2626",
        amber: "#D97706",
        green: "#15803D",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["32px", { lineHeight: "40px" }],
        h2: ["24px", { lineHeight: "32px" }],
        h3: ["18px", { lineHeight: "26px" }],
        body: ["16px", { lineHeight: "28px" }],
        small: ["13px", { lineHeight: "18px" }],
      },
      maxWidth: {
        prose: "72ch",
        chart: "960px",
      },
    },
  },
  plugins: [],
};

export default config;
