/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        primaryDark: "#4f46e5",

        secondary: "#8b5cf6",
        secondaryDark: "#7c3aed",

        emerald: "#00bc7d",
        emeraldDark: "#004f3b",

        lightGray: "#e5e7eb",
        gray: "#99a1af",
        darkGray: "#4a5565",

        background: "#f8fafc",
        surface: "#ffffff",
        text: "#0f172a",

        error: "#f43f5e", // rose-500
        errorSoft: "#ffe4e6", // rose-100

        success: "#10b981",
        successSoft: "#d1fae5",

        warning: "#f59e0b",
        warningSoft: "#fef3c7",

        dark: {
          background: "#0f172a",
          surface: "#1e293b",
          text: "#e2e8f0",
        },
      },
    },
  },
  plugins: [],
};
