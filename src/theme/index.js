import { createTheme } from "@mui/material/styles";

// Palette tokens per Mika's spec (00-theme-tokens-specs.md). Dark is the default.
const palettes = {
  dark: {
    mode: "dark",
    primary: { main: "#64ffda", contrastText: "#0a0e1a" },
    secondary: { main: "#7c93ff" },
    background: { default: "#0a0e1a", paper: "#111827" },
    text: { primary: "#e6edf3", secondary: "#8b98a9" },
    divider: "rgba(255,255,255,0.08)",
  },
  light: {
    mode: "light",
    primary: { main: "#0a7d6b", contrastText: "#ffffff" },
    secondary: { main: "#5b6ee1" },
    // Cool blue-tinted base (not flat grey) so white cards clearly separate.
    background: { default: "#dfe8f4", paper: "#ffffff" },
    text: { primary: "#0a0e1a", secondary: "#475569" },
    divider: "rgba(15,23,42,0.12)",
  },
};

const SANS = '"Inter", system-ui, -apple-system, sans-serif';
const MONO = '"Fira Code", ui-monospace, monospace';

// Factory: build a theme for the given color mode ("dark" | "light").
export function createAppTheme(mode = "dark") {
  return createTheme({
    palette: palettes[mode] ?? palettes.dark,
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: SANS,
      h1: {
        fontSize: "clamp(2.5rem, 6vw, 4rem)",
        fontWeight: 700,
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
      },
      h2: {
        fontSize: "2rem",
        fontWeight: 700,
        lineHeight: 1.15,
        letterSpacing: "-0.015em",
      },
      h3: {
        fontSize: "1.5rem",
        fontWeight: 600,
        lineHeight: 1.2,
        letterSpacing: "-0.01em",
      },
      h5: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.3 },
      body1: { fontSize: "1rem", fontWeight: 400, lineHeight: 1.6 },
      body2: { fontSize: "0.9375rem", fontWeight: 400, lineHeight: 1.55 },
      // Monospace accent — section numbers, tags, micro-labels.
      caption: {
        fontFamily: MONO,
        fontSize: "0.85rem",
        fontWeight: 500,
        lineHeight: 1.4,
        letterSpacing: "0.02em",
      },
      button: {
        fontSize: "0.9375rem",
        fontWeight: 600,
        letterSpacing: "0.01em",
        textTransform: "none",
      },
    },
    components: {
      MuiButton: { defaultProps: { disableElevation: true } },
    },
  });
}

// Shared monospace family for components that need it inline (chips, fallback).
export const monoFontFamily = MONO;
