import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}", "*.{js,ts,jsx,tsx,mdx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "#231F20", // Dark text from logo
        primary: {
          DEFAULT: "#1A2B5B", // Dark Blue from logo
          foreground: "hsl(var(--primary-foreground))",
          50: "#e6e9f0",
          100: "#cdd4e0",
          200: "#9ba7c2",
          300: "#687a9f",
          400: "#364d7d",
          500: "#1A2B5B", // Main dark blue
          600: "#162349",
          700: "#111b37",
          800: "#0c1325",
          900: "#070b13",
        },
        secondary: {
          DEFAULT: "#E02B2B", // Red from logo
          foreground: "hsl(var(--secondary-foreground))",
          50: "#fef0f0",
          100: "#fddcdc",
          200: "#fbb8b8",
          300: "#f89494",
          400: "#f57070",
          500: "#E02B2B", // Main red
          600: "#b32222",
          700: "#861a1a",
          800: "#591111",
          900: "#2c0808",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
