import { createThemeContract } from "@vanilla-extract/css";

export const vars = createThemeContract({
  color: {
    brand: {
      solid: null,
      accent: null,
      subtle: null,
    },
    text: {
      base: null,
      onBrand: null,
      muted: null,
    },
    background: {
      body: null,
      surface: null,
    },
    border: {
      base: null,
    },
    shadow: {
      light: null,
      medium: null,
      strong: null,
      glow: null,
    },
    gray: {
      100: null,
      200: null,
      300: null,
      400: null,
      500: null,
      600: null,
      700: null,
      800: null,
      900: null,
    },
  },
  font: {
    heading: null,
    body: null,
  },
  typography: {
    xs: {
      fontSize: null,
      lineHeight: null,
    },
    sm: {
      fontSize: null,
      lineHeight: null,
    },
    md: {
      fontSize: null,
      lineHeight: null,
    },
    lg: {
      fontSize: null,
      lineHeight: null,
    },
    xl: {
      fontSize: null,
      lineHeight: null,
    },
  },
  spacing: {
    s1: null,
    s2: null,
    s3: null,
    s4: null,
    s5: null,
    s6: null,
    s7: null,
  },
  radius: {
    sm: null,
    md: null,
    lg: null,
    full: null,
  },
  zIndex: {
    base: null,
    sidebar: null,
    dropdown: null,
    modal: null,
    toast: null,
    tooltip: null,
  },
});
