import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#F5EBD7",      // Milky Cream
        cream: "#F5EBD7",          // Milky Cream
        ivory: "#FAF3E4",          // Soft Light Cream
        sand: "#E2D5BC",           // Warm Cream Divider
        "sand-dark": "#CBB998",
        ink: "#231E18",            // Crisp Charcoal Umber
        sepia: "#5B4E3F",
        terracotta: "#B85C38",     // User Palette: Terracotta
        "terracotta-dark": "#964627",
        ochre: "#C9973E",          // User Palette: Ochre
        marigold: "#C9973E",
        olive: "#7A8450",          // User Palette: Olive
        "olive-dark": "#5A6238",
        mehendi: "#7A8450",
        indigo: "#7A8450",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "var(--font-noto-serif-devanagari)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "var(--font-noto-sans-devanagari)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-mono)", "monospace"],
      },
      boxShadow: {
        ledger: "0 1px 0 0 rgba(35, 30, 24, 0.08), 0 12px 30px -18px rgba(35, 30, 24, 0.16)",
        card: "0 2px 10px -4px rgba(35, 30, 24, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
