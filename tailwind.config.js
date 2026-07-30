/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0d12",
        panel: "#14161f",
        panelAlt: "#1a1d29",
        border: "#232635",
        text: "#e8eaf0",
        muted: "#8b93a7",
        accent: "#7c9bff",
        accentAlt: "#a78bfa",
        code: "#0a0c11",
        chip: "#1f2333",
        danger: "#f87171",
        success: "#4ade80",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
      },
    },
  },
  plugins: [],
};
