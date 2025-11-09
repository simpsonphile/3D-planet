import { style } from "@vanilla-extract/css";

// Color preview square
export const colorPreview = style({
  width: 20,
  height: 20,
  borderRadius: 4,
  flexShrink: 0,
  border: "1px solid #ccc",
  display: "inline-block",
  marginRight: 8,
  verticalAlign: "middle",
});
