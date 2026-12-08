import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#063A5D", 900: "#042a44" },
        brand: { blue: "#2364A0" },
        orange: { DEFAULT: "#FE9237", 600: "#B45309" }, // 600 = AA-safe on white for text
        gold: { DEFAULT: "#FEB913", light: "#FFD150" },
        aqua: "#A8DBDE",
        surface: "#F4F5F7",
        ink: "#102B3C",
        muted: "#5B6A77",
      },
      fontFamily: { sans: ["var(--font-work-sans)", "system-ui", "sans-serif"] },
      maxWidth: { content: "1240px" },
      backgroundImage: {
        // Signature gradient: use sparingly (decorative lines, hero detail, special CTA)
        "brand-gradient":
          "linear-gradient(90deg,#FE9237 0%,#FEB913 17%,#FFD150 33%,#063A5D 50%,#F4F5F7 67%,#A8DBDE 83%,#2364A0 100%)",
      },
      boxShadow: { card: "0 1px 2px rgba(6,58,93,.06), 0 8px 24px rgba(6,58,93,.08)" },
    },
  },
  plugins: [],
};
export default config;
