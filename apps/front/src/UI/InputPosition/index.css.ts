import { style } from "@vanilla-extract/css";
import { vars } from "../theme/theme.css";

export const inputPosition = style({
  display: "flex",
  gap: vars.spacing.s2,
});
