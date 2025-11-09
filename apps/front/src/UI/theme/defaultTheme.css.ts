import { createTheme } from "@vanilla-extract/css";
import { vars } from "./theme.css";

export const defaultTheme = createTheme(vars, {
  color: {
    brand: {
      solid: "#4FE3C1", // softer mint-cyan — still vibrant but less blinding
      accent: "#37BBA4", // darker teal for hover/secondary
      subtle: "#2A7C6E", // muted teal for outlines or less prominent accents
    },
    text: {
      base: "#E0E0FF", // Slightly soft white for main text
      onBrand: "#000", // Text on neon buttons (dark contrast)
      muted: "#9CA3AF", // Same as original, for subtle info
    },
    background: {
      body: "#0F0F1F", // Deep space background
      surface: "rgba(15, 15, 31, 0.7)", // Semi-transparent glass panels
    },
    border: {
      base: "#aaaac4", // Subtle dark border for panels
    },
    shadow: {
      light: "0 1px 2px rgba(0, 0, 0, 0.05)",
      medium: "0 4px 6px rgba(0, 0, 0, 0.1)",
      strong: "0 10px 15px rgba(0, 0, 0, 0.15)",
      glow: "0 0 10px rgba(79, 227, 193, 0.4)",
    },
    gray: {
      100: "#F5F5F5",
      200: "#E5E5E5",
      300: "#D4D4D4",
      400: "#A3A3A3",
      500: "#737373",
      600: "#525252",
      700: "#404040",
      800: "#262626",
      900: "#171717",
    },
  },
  font: {
    heading: "'Orbitron', sans-serif",
    body: "'Orbitron', sans-serif",
  },
  typography: {
    xs: {
      fontSize: "1.2rem",
      lineHeight: "1.6rem",
    },
    sm: {
      fontSize: "1.4rem",
      lineHeight: "2rem",
    },
    md: {
      fontSize: "1.6rem",
      lineHeight: "2.4rem",
    },
    lg: {
      fontSize: "2rem",
      lineHeight: "2.8rem",
    },
    xl: {
      fontSize: "2.4rem",
      lineHeight: "3.2rem",
    },
  },
  spacing: {
    s1: "0.2rem",
    s2: "0.4rem",
    s3: "0.8rem",
    s4: "1.6rem",
    s5: "2.4rem",
    s6: "3.2rem",
    s7: "6.4rem",
  },
  radius: {
    sm: "0.4rem",
    md: "0.8rem",
    lg: "1.6rem",
    full: "9999px",
  },
  zIndex: {
    base: "0",
    sidebar: "5",
    dropdown: "10",
    modal: "100",
    toast: "1000",
    tooltip: "10000",
  },
});
