import * as React from "react";
import { input } from "./index.css.ts";
import clsx from "clsx";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input: React.FC<InputProps> = (props) => {
  const { className, ...rest } = props;
  const classes = clsx(input, className);

  return <input type="text" className={classes} {...rest} />;
};
