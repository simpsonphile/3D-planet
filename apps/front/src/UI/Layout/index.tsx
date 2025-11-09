import clsx from "clsx";
import * as styles from "./index.css.ts";
import { useControlsStore } from "@front/stores/ControlsStore.ts";

type LayoutProps = {
  children?: React.ReactNode;
  sidebar?: React.ReactNode;
};

export default function Layout({ children, sidebar }: LayoutProps) {
  const { isControlsEnabled } = useControlsStore();
  return (
    <div>
      <div>{children}</div>

      <div className={styles.sidebar}>
        <div
          className={clsx(
            styles.sidebarContent,
            styles.sidebarContentVariants({ active: !isControlsEnabled })
          )}
        >
          {sidebar}
        </div>
      </div>
    </div>
  );
}
