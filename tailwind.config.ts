import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        ink: {
          50: "#f6f8fb",
          100: "#eaeff5",
          200: "#cfd8e3",
          300: "#a6b4c6",
          400: "#6e8098",
          500: "#425672",
          600: "#2b3d55",
          700: "#1c2a3d",
          800: "#111a2a",
          900: "#0a111e",
          950: "#050912",
        },
        electric: {
          50: "#eaf3ff",
          100: "#d1e4ff",
          200: "#a3c8ff",
          300: "#6ea6ff",
          400: "#3e86ff",
          500: "#1c6cff",
          600: "#0a58f0",
          700: "#0846c2",
          800: "#0a3a95",
          900: "#0d326f",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "SF Pro Text",
          "Satoshi",
          "Neue Montreal",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "Neue Montreal",
          "Satoshi",
          "SF Pro Display",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        // Bumped ~10-15% above Tailwind's stock scale, site-wide, for
        // readability — especially on mobile where the defaults read small.
        // Spacing utilities (padding/margin/gap) are untouched, so layouts
        // keep their proportions; only text itself grows.
        xs: ["0.8125rem", { lineHeight: "1.2rem" }], // 13px (was 12px)
        sm: ["0.9375rem", { lineHeight: "1.4rem" }], // 15px (was 14px)
        base: ["1.0625rem", { lineHeight: "1.65rem" }], // 17px (was 16px)
        lg: ["1.1875rem", { lineHeight: "1.75rem" }], // 19px (was 18px)
        xl: ["1.3125rem", { lineHeight: "1.8rem" }], // 21px (was 20px)
        "2xl": ["1.625rem", { lineHeight: "2.1rem" }], // 26px (was 24px)
        "3xl": ["2rem", { lineHeight: "2.4rem" }], // 32px (was 30px)
        "4xl": ["2.375rem", { lineHeight: "2.6rem" }], // 38px (was 36px)
        "5xl": ["3.25rem", { lineHeight: "1" }], // 52px (was 48px)
        "6xl": ["4rem", { lineHeight: "1" }], // 64px (was 60px)
        "display-xl": ["clamp(2.75rem, 6vw, 5.75rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "600" }],
        "display-lg": ["clamp(2.25rem, 4.5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "600" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10, 17, 30, 0.04), 0 8px 24px rgba(10, 17, 30, 0.06)",
        glass: "0 8px 32px rgba(10, 17, 30, 0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
        glow: "0 0 0 1px rgba(28,108,255,0.35), 0 0 48px rgba(28,108,255,0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.4)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scaleY(1)" },
          "10%": { transform: "scaleY(1.6)" },
          "20%": { transform: "scaleY(0.6)" },
          "30%": { transform: "scaleY(1.9)" },
          "40%": { transform: "scaleY(1)" },
        },
        cardIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "card-in": "cardIn 0.45s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
