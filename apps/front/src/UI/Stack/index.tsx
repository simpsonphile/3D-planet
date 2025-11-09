import type { HTMLAttributes } from "react";
import { variants } from "./index.css";
import clsx from "clsx";

import type { vars } from "../theme/theme.css";

interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: "row" | "column";
  wrap?: "wrap" | "noWrap";
  gap?: keyof typeof vars.spacing;
}

export const Stack = ({
  direction = "column",
  gap,
  wrap,
  className,
  ...props
}: StackProps) => {
  return (
    <div
      className={clsx(variants({ direction, gap, wrap }), className)}
      {...props}
    />
  );
};
