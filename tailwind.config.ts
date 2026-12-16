import type { Config } from "tailwindcss";

// Lets classes such as ring-cream/40 work with colours that are CSS variables.
const token = (name: string) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        tint: token("tint"),
        cream: token("cream"),
        "cream-dim": token("cream-dim"),
        "cream-mute": token("cream-mute"),
        line: "var(--line)",
        periwinkle: token("periwinkle"),
        butter: token("butter"),
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
