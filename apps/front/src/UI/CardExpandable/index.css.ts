import { vars } from "../theme/theme.css";
import { style } from "@vanilla-extract/css";

const chevronClass = style({
  transition: "transform .2s",
  selectors: {
    '[data-state="open"] &': {
      transform: "rotate(180deg)",
    },
  },
});

const titleWrapper = style({
  display: "flex",
});

const triggerClass = style({
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: vars.spacing.s2,
});

const contentContainer = style({
  marginTop: vars.spacing.s4,
});

export default { chevronClass, titleWrapper, triggerClass, contentContainer };
