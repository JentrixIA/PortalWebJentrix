/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /**
         * Identidad Jentrix Solutions: negro protagonista + dorado de acento.
         * Se conservan los nombres de token (navy/steel/turquoise) por
         * compatibilidad con los componentes; su significado es ahora:
         *   navy      → negro / ónix graduado (color corporativo principal)
         *   turquoise → dorado graduado (acento)
         *   steel     → gris cálido / champán neutro (secundario)
         */

        // Negro / ónix (antes "navy")
        navy: {
          DEFAULT: "#0E0E10",
          50: "#EDEDEE",
          100: "#D5D5D7",
          200: "#AAAAAD",
          300: "#7E7E82",
          400: "#4F4F54",
          500: "#2B2B2F",
          600: "#1C1C20",
          700: "#161618",
          800: "#0E0E10",
          900: "#060607",
        },

        // Gris cálido / champán neutro (antes "steel")
        steel: {
          DEFAULT: "#8A826E",
          50: "#F6F4EF",
          100: "#EAE6DB",
          200: "#D5CDBB",
          300: "#BCB199",
          400: "#A2957A",
          500: "#8A826E",
          600: "#6E6757",
          700: "#524D41",
          800: "#36332B",
          900: "#1B1915",
        },

        // Dorado graduado (antes "turquoise" → acento)
        turquoise: {
          DEFAULT: "#D4AF37",
          50: "#FBF6E6",
          100: "#F6EAC2",
          200: "#EDD68A",
          300: "#E3C25A",
          400: "#DBB546",
          500: "#D4AF37",
          600: "#B4902A",
          700: "#8C6E1F",
          800: "#5E4A15",
          900: "#30260B",
        },

        // Acceso directo a los dorados con nombre explícito (opcional)
        gold: {
          DEFAULT: "#D4AF37",
          soft: "#E3C25A",
          deep: "#B4902A",
        },

        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F6F4EF",
        },
        ink: {
          DEFAULT: "#1A1A1C",
          soft: "#6B6B70",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(14,14,16,0.05), 0 8px 24px rgba(14,14,16,0.08)",
        "soft-lg": "0 2px 4px rgba(14,14,16,0.07), 0 18px 48px rgba(14,14,16,0.12)",
        glow: "0 0 0 1px rgba(212,175,55,0.35), 0 12px 32px rgba(212,175,55,0.22)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      backgroundImage: {
        // Gradiente negro → carbón con insinuación dorada (tonos graduados)
        "navy-steel":
          "linear-gradient(135deg, #0E0E10 0%, #2B2B2F 55%, #4F4F54 140%)",
        "gold-gradient":
          "linear-gradient(135deg, #E3C25A 0%, #D4AF37 50%, #B4902A 100%)",
        "grid-faint":
          "linear-gradient(to right, rgba(212,175,55,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.07) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
