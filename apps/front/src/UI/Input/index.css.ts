import { style } from "@vanilla-extract/css";
import { vars } from "../theme/theme.css";

export const input = style({
  width: "100%",
  padding: vars.spacing.s3,
  borderRadius: vars.radius.sm,
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: vars.color.border.base,
  background: "transparent",
  color: vars.color.text.base,
  fontFamily: vars.font.heading,
  outline: "none",
  backdropFilter: "blur(8px)",
  transition: "all 150ms ease",

  selectors: {
    "&::placeholder": {
      color: "#9CA3AF",
    },
    "&:focus": {
      borderColor: "#0FFFC1",
      boxShadow: "0 0 8px #0FFFC1",
    },
  },
});
