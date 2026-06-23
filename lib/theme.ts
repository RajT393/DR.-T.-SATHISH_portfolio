/**
 * Design system tokens for "The Sathish Institute"
 * Theme constants for use in React components, R3F scenes, and shaders
 */

export const THEME = {
  colors: {
    void: "#05080d",
    labNavy: "#0a1420",
    panel: "#0e1a26",
    bioBlue: "#3ec6ff",
    bioBlueDim: "#1b6fb0",
    teal: "#2be0c4",
    gold: "#d8b673", // Awards only
    ink: "#eaf2f7",
    inkDim: "#8ea4b3",
  },
  fonts: {
    sora: "var(--font-sora), sans-serif",
    ibmPlexMono: "var(--font-ibm-plex-mono), monospace",
    inter: "var(--font-inter), sans-serif",
  },
} as const;

export type ThemeColors = typeof THEME.colors;
export type ThemeFonts = typeof THEME.fonts;
