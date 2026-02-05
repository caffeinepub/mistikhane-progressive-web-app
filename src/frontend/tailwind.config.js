/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glow: {
          "0%, 100%": { 
            boxShadow: "0 0 30px rgba(236, 72, 153, 0.6), 0 0 60px rgba(168, 85, 247, 0.4)" 
          },
          "50%": { 
            boxShadow: "0 0 50px rgba(236, 72, 153, 0.8), 0 0 100px rgba(168, 85, 247, 0.6)" 
          },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        hop: {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "25%": { transform: "translateY(-20px) scale(1.05)" },
          "50%": { transform: "translateY(-30px) scale(1.1)" },
          "75%": { transform: "translateY(-15px) scale(1.05)" },
        },
        fadeInGlow: {
          "0%": {
            opacity: "0",
            transform: "translateX(-50%) translateY(-10px) scale(0.9)",
            filter: "blur(4px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(-50%) translateY(0) scale(1)",
            filter: "blur(0)",
          },
        },
        "sparkle-1": {
          "0%, 100%": {
            opacity: "0.5",
            transform: "scale(0.9) rotate(0deg)",
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.4) rotate(180deg)",
          },
        },
        "sparkle-2": {
          "0%, 100%": {
            opacity: "0.6",
            transform: "scale(1) rotate(0deg)",
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.3) rotate(-180deg)",
          },
        },
        "sparkle-3": {
          "0%, 100%": {
            opacity: "0.4",
            transform: "scale(0.8) rotate(0deg)",
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.5) rotate(90deg)",
          },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        breathing: {
          "0%, 100%": {
            opacity: "0.5",
            transform: "scale(0.95)",
          },
          "50%": {
            opacity: "0.9",
            transform: "scale(1.05)",
          },
        },
        "particle-float": {
          "0%, 100%": {
            transform: "translate(0, 0) scale(1)",
            opacity: "0",
          },
          "10%": {
            opacity: "0.8",
          },
          "50%": {
            transform: "translate(var(--float-x, 20px), var(--float-y, -30px)) scale(1.3)",
            opacity: "1",
          },
          "90%": {
            opacity: "0.6",
          },
          "100%": {
            transform: "translate(var(--float-x-end, -20px), var(--float-y-end, -60px)) scale(0.8)",
            opacity: "0",
          },
        },
        reactivate: {
          "0%": {
            transform: "scale(1)",
            filter: "brightness(1)",
          },
          "25%": {
            transform: "scale(1.15)",
            filter: "brightness(1.4)",
          },
          "50%": {
            transform: "scale(1.08)",
            filter: "brightness(1.6)",
          },
          "75%": {
            transform: "scale(1.15)",
            filter: "brightness(1.4)",
          },
          "100%": {
            transform: "scale(1)",
            filter: "brightness(1)",
          },
        },
        "fade-in-scale": {
          "0%": {
            opacity: "0",
            transform: "scale(0.92)",
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)",
          },
        },
        "wave-flow": {
          "0%": {
            transform: "translateX(-100%) translateY(0)",
          },
          "100%": {
            transform: "translateX(100%) translateY(0)",
          },
        },
        "light-pulse": {
          "0%, 100%": {
            opacity: "0.35",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.7",
            transform: "scale(1.15)",
          },
        },
        "gentle-bounce": {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
        "aura-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 40px rgba(236, 72, 153, 0.4), 0 0 80px rgba(168, 85, 247, 0.3)",
          },
          "50%": {
            boxShadow: "0 0 60px rgba(236, 72, 153, 0.6), 0 0 120px rgba(168, 85, 247, 0.5)",
          },
        },
        "sparkle-rotate": {
          "0%, 100%": {
            opacity: "0.5",
            transform: "scale(0.9) rotate(0deg)",
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.3) rotate(180deg)",
          },
        },
        "gentle-wave": {
          "0%, 100%": {
            transform: "translateY(0px) scale(1)",
          },
          "25%": {
            transform: "translateY(-3px) scale(1.005)",
          },
          "50%": {
            transform: "translateY(0px) scale(1)",
          },
          "75%": {
            transform: "translateY(3px) scale(0.995)",
          },
        },
      },
      animation: {
        shimmer: "shimmer 4s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        "spin-slow": "spin-slow 3s linear infinite",
        hop: "hop 0.6s ease-in-out",
        "fade-in": "fadeInGlow 0.6s ease-out forwards",
        "fade-in-scale": "fade-in-scale 0.7s ease-out",
        "sparkle-1": "sparkle-1 2.5s ease-in-out infinite",
        "sparkle-2": "sparkle-2 3s ease-in-out infinite 0.3s",
        "sparkle-3": "sparkle-3 2.7s ease-in-out infinite 0.6s",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        breathing: "breathing 2.5s ease-in-out infinite",
        "particle-float": "particle-float 4s ease-in-out infinite",
        reactivate: "reactivate 1.5s ease-in-out",
        "wave-flow": "wave-flow 4s linear infinite",
        "light-pulse": "light-pulse 3s ease-in-out infinite",
        "gentle-bounce": "gentle-bounce 2.5s ease-in-out infinite",
        "aura-pulse": "aura-pulse 3s ease-in-out infinite",
        "sparkle-rotate": "sparkle-rotate 3s ease-in-out infinite",
        "gentle-wave": "gentle-wave 4s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 30px rgba(236, 72, 153, 0.7), 0 0 60px rgba(168, 85, 247, 0.5)",
        "glow-lg": "0 0 50px rgba(236, 72, 153, 0.9), 0 0 100px rgba(168, 85, 247, 0.7)",
        "soft": "0 3px 20px rgba(0, 0, 0, 0.10)",
        "soft-lg": "0 6px 35px rgba(0, 0, 0, 0.15)",
        "mystical": "0 8px 40px rgba(168, 85, 247, 0.25), 0 12px 80px rgba(236, 72, 153, 0.20)",
        "warm": "0 6px 30px rgba(251, 146, 60, 0.25), 0 10px 60px rgba(236, 72, 153, 0.15)",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
