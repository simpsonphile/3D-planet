import { vars } from "../theme/theme.css";
import { globalStyle, style } from "@vanilla-extract/css";

const base = style({
  width: 200,
});

const trigger = style({
  cursor: "pointer",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  background: "none",
  border: "1px solid black",
  borderRadius: vars.radius.sm,
  textAlign: "left",
  height: vars.spacing.s5,
});

globalStyle(`${trigger} span`, {
  display: "block",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  pointerEvents: "none",
});

const triggerIcon = style({
  transition: ".2s transform",
  selectors: {
    '[data-state="open"] > &': {
      transform: "rotate(180deg)",
    },
  },
});

const content = style({
  width: "100%",
  marginTop: vars.spacing.s5,
  background: "white",
  border: "1px solid black",
  borderRadius: vars.radius.sm,
});

const option = style({
  width: "100%",
  height: vars.spacing.s5,
  padding: `${vars.spacing.s2}`,

  selectors: {
    "&:not(:last-child)": {
      borderBottom: "1px solid black",
    },
  },
});

export default { base, trigger, triggerIcon, content, option };
