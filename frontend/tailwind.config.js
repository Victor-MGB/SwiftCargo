/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F1E9",
        cream: "#FBF9F3",
        ink: "#1C1917",
        inkSoft: "#6B6559",
        line: "#E5DFD2",
        lineDark: "#C9C1B0",
        pine: {
          DEFAULT: "#20372D",
          deep: "#16241E",
          mid: "#2F4A3E",
          soft: "#4A6B5C",
        },
        ember: {
          DEFAULT: "#E4572E",
          deep: "#C2451C",
          soft: "#F08B5E",
          wash: "#FBE9E0",
        },
      },
      fontFamily: {
        sans: ["Archivo", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        card: "14px",
        btn: "9px",
        input: "9px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28, 25, 23, 0.05), 0 3px 10px rgba(28, 25, 23, 0.04)",
        lift: "0 18px 40px -18px rgba(28, 25, 23, 0.28)",
        pop: "0 24px 60px -24px rgba(22, 36, 30, 0.35)",
      },
    },
  },
  plugins: [],
};
