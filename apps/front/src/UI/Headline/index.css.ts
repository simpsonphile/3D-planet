import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";

import { vars } from "../theme/theme.css";

export const base = style({
  fontFamily: vars.font.heading,
  fontWeight: 600,
  margin: 0,
  color: vars.color.text.base,
});

export const variants = recipe({
  base,
  variants: {
    size: {
      xs: {
        fontSize: vars.typography.xs.fontSize,
        lineHeight: vars.typography.xs.lineHeight,
      },
      sm: {
        fontSize: vars.typography.sm.fontSize,
        lineHeight: vars.typography.sm.lineHeight,
      },
      md: {
        fontSize: vars.typography.md.fontSize,
        lineHeight: vars.typography.md.lineHeight,
      },
      lg: {
        fontSize: vars.typography.lg.fontSize,
        lineHeight: vars.typography.lg.lineHeight,
      },
      xl: {
        fontSize: vars.typography.xl.fontSize,
        lineHeight: vars.typography.xl.lineHeight,
      },
    },
  },
});
