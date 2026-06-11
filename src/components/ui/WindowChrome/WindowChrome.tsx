import type { ReactNode } from "react";
import { classNames } from "../../../utils/helpers/classNames";

type WindowChromeProps = {
  title: ReactNode;
  right?: ReactNode;
  className?: string;
};

export function WindowChrome({ title, right, className }: WindowChromeProps) {
  return (
    <div className={classNames("flex items-center gap-3", className)}>
      <span className="flex gap-[7px]">
        <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
        <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
        <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
      </span>
      {title}
      {right}
    </div>
  );
}
