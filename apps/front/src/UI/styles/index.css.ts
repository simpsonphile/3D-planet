import { vars } from "../theme/theme.css";
import { globalStyle } from "@vanilla-extract/css";

globalStyle("html", {
  margin: 0,
  fontSize: "62.5%", // 1rem === 10px
});

globalStyle("body", {
  color: vars.color.text.base,
  margin: 0,
  padding: 0,
  fontSize: "1.6rem",
});

// Webkit scrollbar styles
globalStyle("::-webkit-scrollbar", {
  width: "8px",
  height: "8px",
});

globalStyle("::-webkit-scrollbar-track", {
  background: vars.color.background.surface,
});

globalStyle("::-webkit-scrollbar-thumb", {
  background: vars.color.brand.subtle,
  transition: "background 0.2s ease",
});

globalStyle("::-webkit-scrollbar-thumb:hover", {
  background: vars.color.brand.accent,
});

// Firefox scrollbar styles
globalStyle("*", {
  scrollbarWidth: "thin",
  scrollbarColor: `${vars.color.brand.subtle} ${vars.color.background.surface}`,
});
