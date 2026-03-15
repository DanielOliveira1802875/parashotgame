import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        display: ['"Baloo 2"', '"Trebuchet MS"', "sans-serif"],
        body: ['"Nunito"', '"Segoe UI"', "sans-serif"],
      },
      borderRadius: {
        xl: "1.5rem",
        "2xl": "2rem",
        "3xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 22px 55px -28px rgba(82, 69, 52, 0.35)",
        floaty: "0 24px 70px -24px rgba(255, 164, 116, 0.45)",
      },
      keyframes: {
        bob: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        bob: "bob 6s ease-in-out infinite",
        glow: "glow 5s ease-in-out infinite",
      },
      backgroundImage: {
        confetti:
          "radial-gradient(circle at 20% 20%, rgba(255, 190, 139, 0.45) 0, rgba(255, 190, 139, 0.45) 10%, transparent 11%), radial-gradient(circle at 80% 10%, rgba(255, 145, 127, 0.35) 0, rgba(255, 145, 127, 0.35) 8%, transparent 9%), radial-gradient(circle at 75% 70%, rgba(147, 214, 191, 0.4) 0, rgba(147, 214, 191, 0.4) 10%, transparent 11%), radial-gradient(circle at 15% 80%, rgba(147, 174, 235, 0.35) 0, rgba(147, 174, 235, 0.35) 9%, transparent 10%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
