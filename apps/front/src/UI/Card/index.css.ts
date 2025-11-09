import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";

import { vars } from "../theme/theme.css";

export const base = style({
  borderRadius: vars.radius.md,
  padding: vars.spacing.s3,
  color: vars.color.text.base,
});

export const variants = recipe({
  base,
  variants: {
    variant: {
      normal: {
        background: "transparent",
      },
      surface: {
        background: vars.color.background.surface,
      },
      elevated: {
        borderColor: vars.color.border.base,
        borderWidth: "0.1rem",
        borderStyle: "solid",
      },
    },
  },
});
