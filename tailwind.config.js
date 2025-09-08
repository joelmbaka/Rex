/** @type {import('tailwindcss').Config} */
module.exports = {
  // Use class strategy so the root 'dark' class toggles variants app-wide
  darkMode: "class",
  // Include all files that will use Nativewind classes
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Brand palette
        brand: {
          primary: "#6366f1", // indigo-500
          secondary: "#06b6d4", // cyan-500
          accent: "#f59e0b", // amber-500
          success: "#22c55e", // green-500
          danger: "#ef4444", // red-500
          muted: "#6b7280", // gray-500
          dark: "#0b1220", // dark mode
          light: "#ffffff", // light mode
        },
        // Semantic surfaces
        bg: {
          light: "#ffffff",
          dark: "#0b1220",
        },
        surface: {
          light: "#f8fafc", // slate-50
          dark: "#0f172a", // slate-900
        },
        foreground: {
          light: "#0f172a", // slate-900
          dark: "#e5e7eb", // gray-200
        },
      },
      fontFamily: {
        sans: ["System"],
        mono: ["SpaceMono", "ui-monospace", "SFMono-Regular"],
        display: ["SpaceMono", "ui-monospace", "SFMono-Regular"],
      },
    },
  },
  plugins: [],
};
