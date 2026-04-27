import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f8f9fa",
        surface: "#f8f9fa",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f3f4f5",
        "surface-container": "#edeeef",
        "surface-container-high": "#e7e8e9",
        "surface-container-highest": "#e1e3e4",
        "surface-variant": "#e1e3e4",
        primary: "#000000",
        "primary-container": "#141b2b",
        "on-primary": "#ffffff",
        "on-primary-container": "#7d8497",
        secondary: "#1b6b4f",
        "secondary-container": "#a6f2cf",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#247155",
        "on-surface": "#191c1d",
        "on-surface-variant": "#45464c",
        outline: "#76777d",
        "outline-variant": "#c6c6cd",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.25rem, 6vw, 3rem)", { lineHeight: "1.1", fontWeight: "700" }],
        h1: ["2rem", { lineHeight: "1.2", fontWeight: "700" }],
        h2: ["1.5rem", { lineHeight: "1.3", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["1rem", { lineHeight: "1.5", fontWeight: "400" }],
        "label-sm": ["0.875rem", { lineHeight: "1.4", fontWeight: "600" }],
      },
      spacing: {
        gutter: "20px",
        xs: "8px",
        sm: "16px",
        md: "24px",
        lg: "48px",
        xl: "80px",
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        ambient: "0 20px 60px rgba(20, 27, 43, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
