import type { HTMLAttributes } from "react";
import Headline from "../Headline";
import * as styles from "./index.css";

type FormFieldProps = {
  label: string;
  children: React.ReactNode;
} & HTMLAttributes<HTMLDivElement>;

export default function FormField(props: FormFieldProps) {
  const { label, children, ...rest } = props;

  return (
    <div {...rest}>
      <Headline className={styles.label} size="xs">
        {label}
      </Headline>
      {children}
    </div>
  );
}
