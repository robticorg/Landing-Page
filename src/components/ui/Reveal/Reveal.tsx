import type { ReactNode } from "react";
import { classNames } from "../../../utils/helpers/classNames";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3 | 4;
};

export function Reveal({ children, className, delay }: RevealProps) {
  return (
    <div className={classNames("reveal", className)} data-d={delay}>
      {children}
    </div>
  );
}
