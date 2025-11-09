import { style } from "@vanilla-extract/css";
import { vars } from "../theme/theme.css";

import { recipe } from "@vanilla-extract/recipes";

const base = style({
  display: "flex",
});

export const variants = recipe({
  base,
  variants: {
    wrap: {
      wrap: {
        flexWrap: "wrap",
      },
      noWrap: {
        flexWrap: "nowrap",
      },
    },
    direction: {
      column: {
        flexDirection: "column",
      },
      row: {
        flexDirection: "row",
      },
    },
    gap: Object.fromEntries(
      Object.entries(vars.spacing).map(([key, value]) => [key, { gap: value }])
    ) as Record<keyof typeof vars.spacing, { gap: string }>,
  },
});
