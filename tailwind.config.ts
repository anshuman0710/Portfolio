import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* Semantic theme tokens wired to CSS custom properties in globals.css */
      colors: {
        canvas: "var(--surface-canvas)",
        "canvas-subtle": "var(--surface-subtle)",
        surface: "var(--surface-card)",
        raised: "var(--surface-raised)",
        ink: "var(--ink-primary)",
        "ink-secondary": "var(--ink-secondary)",
        "ink-muted": "var(--ink-muted)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-ink": "var(--accent-ink)",
        "accent-soft": "var(--accent-soft)",
        hairline: "var(--border-hairline)",
        "hairline-strong": "var(--border-strong)",
        positive: "var(--status-positive)",
        negative: "var(--status-negative)",
      },
      /* Intentional 3-voice editorial pairing: Display Serif / UI Sans / True Mono */
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-geist)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      /* Fluid editorial type scale with optical line heights and tracking */
      fontSize: {
        "display-hero": [
          "clamp(3rem, 7.2vw, 5.75rem)",
          { lineHeight: "1.0", letterSpacing: "-0.03em" },
        ],
        "display-section": [
          "clamp(2.25rem, 4.4vw, 3.75rem)",
          { lineHeight: "1.06", letterSpacing: "-0.025em" },
        ],
        "heading-card": [
          "clamp(1.375rem, 2.2vw, 1.875rem)",
          { lineHeight: "1.2", letterSpacing: "-0.015em" },
        ],
        "figure-stat": [
          "clamp(2.25rem, 4vw, 3.5rem)",
          { lineHeight: "1.0", letterSpacing: "-0.025em" },
        ],
        "body-lg": ["1.125rem", { lineHeight: "1.65", letterSpacing: "0em" }],
        body: ["0.9375rem", { lineHeight: "1.6", letterSpacing: "0em" }],
        caption: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "0em" }],
        meta: ["0.75rem", { lineHeight: "1.35", letterSpacing: "0.02em" }],
      },
      /* Container & reading-measure rules */
      maxWidth: {
        editorial: "80rem",
        reading: "42rem",
        narrow: "32rem",
      },
      /* Strict nested corner-radius system (inner = outer - padding, >= 4px) */
      borderRadius: {
        tag: "0.375rem",     // 6px  - chips, keycaps, mono badges
        control: "0.5rem",   // 8px  - buttons, inputs, icon controls
        media: "0.75rem",    // 12px - inner screenshots inside padded cards
        card: "1rem",        // 16px - cards, project rows, experience blocks
        panel: "1.25rem",    // 20px - modals, large showcase frames
      },
      /* Neutral elevation only - zero colored glows */
      boxShadow: {
        "surface-light": "0 1px 2px rgba(15, 23, 42, 0.05), 0 8px 24px -12px rgba(15, 23, 42, 0.08)",
        "floating-light": "0 12px 32px -12px rgba(15, 23, 42, 0.14)",
        "panel-dark": "0 24px 64px -20px rgba(0, 0, 0, 0.65)",
        "inset-top": "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
      /* Single unified motion curve & disciplined durations */
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        micro: "140ms",
        fast: "180ms",
        base: "240ms",
        enter: "420ms",
        theme: "520ms",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
