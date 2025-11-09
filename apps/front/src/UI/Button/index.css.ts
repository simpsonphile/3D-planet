import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";

import { vars } from "../theme/theme.css";

const activeTabStyle = {
  backgroundColor: vars.color.brand.accent,
  borderColor: vars.color.border.base,
};

const activeSegmentStyle = {
  backgroundColor: vars.color.brand.accent,
  borderColor: vars.color.border.base,
};

export const base = style({
  borderWidth: 1,
  borderColor: "transparent",
  borderStyle: "solid",

  lineHeight: 1,

  cursor: "pointer",
  transition:
    "background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease",

  selectors: {
    "&:disabled": {
      cursor: "not-allowed",
      opacity: 0.5,
    },
  },
});

export const variants = recipe({
  base,
  variants: {
    variant: {
      primary: {
        backgroundColor: vars.color.brand.accent,
        color: vars.color.text.onBrand,
        // borderColor: vars.color.border.base,
        borderRadius: vars.radius.md,
      },
      secondary: {
        backgroundColor: vars.color.brand.subtle,
        color: vars.color.text.base,
        // borderColor: vars.color.border.base,
        borderRadius: vars.radius.md,
      },
      segment: {
        backgroundColor: "transparent",
        color: vars.color.text.base,
        borderColor: "transparent",
        borderRadius: vars.radius.lg,
        '&[data-state="on"]': activeSegmentStyle,
        '&[data-state="active"]': activeSegmentStyle,
      },
      tab: {
        backgroundColor: "transparent",
        color: vars.color.text.base,
        borderColor: "transparent",
        borderTopLeftRadius: vars.radius.md,
        borderTopRightRadius: vars.radius.md,
        borderBottom: 0,
        selectors: {
          '&[data-state="on"]': activeTabStyle,
          '&[data-state="active"]': activeTabStyle,
        },
      },
    },
    size: {
      small: {
        padding: `${vars.spacing.s2} ${vars.spacing.s3}`,
        fontSize: vars.typography.sm.fontSize,
      },
      normal: {
        padding: `${vars.spacing.s3} ${vars.spacing.s4}`,
        fontSize: vars.typography.md.fontSize,
      },
      large: {
        padding: `${vars.spacing.s3} ${vars.spacing.s4}`,
        fontSize: vars.typography.lg.fontSize,
      },
    },
    active: {
      true: {},
      false: {},
    },
  },

  compoundVariants: [
    {
      variants: {
        variant: "segment",
        active: true,
      },
      style: activeSegmentStyle,
    },
    {
      variants: {
        variant: "tab",
        active: true,
      },
      style: activeTabStyle,
    },
  ],

  defaultVariants: {
    variant: "primary",
    size: "normal",
  },
});
