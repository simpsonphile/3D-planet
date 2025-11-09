import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";

import { vars } from "../theme/theme.css";

export const sidebar = style({
  position: "fixed",
  right: 0,
  top: 0,
  zIndex: vars.zIndex.sidebar,
});

export const sidebarBtn = style({
  position: "absolute",
  top: vars.spacing.s3,
  right: vars.spacing.s3,
});

export const sidebarContent = style({
  width: 400,
  padding: vars.spacing.s3,
  height: "100vh",
  overflow: "auto",

  transition: "blur 0.2s, opacity 0.2s",
});

export const sidebarContentVariants = recipe({
  base: sidebarContent,
  variants: {
    active: {
      true: {
        opacity: 1,
        filter: "blur(0px);",
      },
      false: {
        opacity: 0,
        filter: "blur(4px);",
      },
    },
  },
});
