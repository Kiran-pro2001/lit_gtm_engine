import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      colors: {
        ink: {
          25: "#FAFAFA",
          50: "#F5F5F7",
          100: "#ECECF0",
          200: "#DFDFE6",
          300: "#C7C7D1",
          400: "#9C9CAB",
          500: "#74747F",
          600: "#54545E",
          700: "#3B3B43",
          800: "#25252B",
          900: "#16161A",
          950: "#0B0B0D"
        },
        brand: {
          50: "#F2F1FF",
          100: "#E6E3FF",
          200: "#CDC6FF",
          300: "#AEA1FF",
          400: "#8D7CFC",
          500: "#6C56F5",
          600: "#5A3FE0",
          700: "#4931B8",
          800: "#392790",
          900: "#2A1D6B"
        },
        lit: {
          orange: "#FF7A1A",
          pink: "#EC1E7C",
          blue: "#2F7DFF",
          green: "#16C784",
          purple: "#7C5CFF",
          yellow: "#FFD23F"
        }
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.2), 0 8px 24px -8px rgba(0,0,0,0.5)",
        card: "0 1px 1px rgba(0,0,0,0.15), 0 2px 12px rgba(0,0,0,0.25)",
        glow: "0 0 0 1px rgba(108,86,245,0.3), 0 8px 30px -6px rgba(108,86,245,0.45)"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        floatGlow: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(2%, -3%) scale(1.05)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        "fade-in-up": "fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fadeIn 0.4s ease-out both",
        "float-glow": "floatGlow 12s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
