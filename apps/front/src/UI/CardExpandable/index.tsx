import type { ReactNode } from "react";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import Card from "../Card";
import Headline from "../Headline";

import type { CardProps } from "../Card";
import style from "./index.css";

type CardExpandableProps = {
  title: ReactNode;
  titleAddon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
} & Omit<CardProps, "title">;

const CardExpandable = (props: CardExpandableProps) => {
  const { title, titleAddon, variant, children, defaultOpen = false } = props;

  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue={defaultOpen ? "default" : undefined}
    >
      <Accordion.Item value="default" asChild>
        <Card variant={variant}>
          <div className={style.titleWrapper}>
            <Accordion.Trigger asChild>
              <Headline size="sm" className={style.triggerClass}>
                <ChevronDownIcon className={style.chevronClass} />
                {title}
              </Headline>
            </Accordion.Trigger>

            {titleAddon}
          </div>

          <Accordion.Content className={style.contentContainer}>
            {children}
          </Accordion.Content>
        </Card>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default CardExpandable;
