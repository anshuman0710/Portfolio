/**
 * Single source of truth for Anshuman Mishra's portfolio design system.
 * Derived with Unslop: editorial minimalism + precision developer craft.
 *
 * Keep CSS custom properties in `src/app/globals.css` synchronized with
 * these typed constants when building or refactoring components, SVG
 * diagrams, or motion choreography.
 */

export const DESIGN_DIRECTION = {
  product:
    "Personal engineering portfolio for Anshuman Mishra showcasing real-time, backend, and RAG systems.",
  character: ["quiet", "sharp", "engineered"],
  world: {
    dark: "Warm anodised obsidian with drafting-paper alabaster ink and muted copper.",
    light: "Cool drafting vellum sky with midnight slate ink and royal cobalt.",
  },
  signature:
    "Geist Mono key-value metadata, indices, dates, and tabular figures anchored to a 4px grid.",
} as const;

export const COLOR_TOKENS = {
  dark: {
    canvas: "#111110",
    subtle: "#151513",
    card: "#191917",
    raised: "#22221F",
    inkPrimary: "#EFECE6",
    inkSecondary: "#A8A39B",
    inkMuted: "#8F8A82",
    accent: "#D98564",
    accentHover: "#E49A7D",
    accentInk: "#111110",
    accentSoft: "rgba(217, 133, 100, 0.14)",
    hairline: "rgba(239, 236, 230, 0.09)",
    borderStrong: "rgba(239, 236, 230, 0.18)",
    positive: "#4CC38A",
    negative: "#E5484D",
  },
  light: {
    canvas: "#F4F7FB",
    subtle: "#EBF1F8",
    card: "#FFFFFF",
    raised: "#F0F4F9",
    inkPrimary: "#0F172A",
    inkSecondary: "#475569",
    inkMuted: "#5B6B82",
    accent: "#1D4ED8",
    accentHover: "#1E40AF",
    accentInk: "#FFFFFF",
    accentSoft: "rgba(29, 78, 216, 0.09)",
    hairline: "rgba(15, 23, 42, 0.09)",
    borderStrong: "rgba(15, 23, 42, 0.18)",
    positive: "#16A34A",
    negative: "#DC2626",
  },
} as const;

export const SPACING_GRID = {
  unit: 4,
  scale: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128] as const,
  controlPaddingX: 20,
  cardPaddingCompact: 20,
  cardPaddingDefault: 24,
  cardPaddingFeature: 32,
  pagePaddingX: { mobile: 20, tablet: 40, desktop: 56 },
  sectionPaddingY: { mobile: 64, desktop: 96 },
  containerMaxWidth: 1280,
  readingMaxWidth: 672,
} as const;

export const RADIUS_SCALE = {
  tag: 6,
  control: 8,
  media: 12,
  card: 16,
  panel: 20,
} as const;

export const MOTION_TOKENS = {
  ease: [0.22, 1, 0.36, 1] as const,
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  durations: {
    micro: 0.14,
    hover: 0.18,
    menu: 0.22,
    enter: 0.42,
    theme: 0.52,
  },
  stagger: 0.05,
  enterOffsetY: 12,
  pressScale: 0.98,
} as const;
