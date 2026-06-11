import type { ButtonHTMLAttributes } from "react";
import { classNames } from "../../../utils/helpers/classNames";
import type { ButtonProps } from "./Button.types";

const base = "inline-flex items-center gap-[9px] text-[14px] font-medium tracking-[-0.005em] px-4 h-[38px] rounded-[8px] border border-transparent transition-[background,border-color,color] duration-[180ms] [transition-timing-function:var(--ease)] whitespace-nowrap";
const base_svg = "[&_svg]:w-4 [&_svg]:h-4 [&_svg]:flex-none";

const variantClass = {
  primary: "text-white bg-accent border-white/[.16] hover:bg-[#5d9af9]",
  solid:   "text-bg bg-foreground hover:bg-white",
  ghost:   "text-foreground bg-surface-2 border-line-2 hover:bg-surface-3 hover:border-line-3",
};

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  const classes = classNames(base, base_svg, variantClass[variant], className);

  if ("href" in props && props.href) {
    const anchorProps = props;
    return <a className={classes} {...anchorProps}>{children}</a>;
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button className={classes} type={buttonProps.type ?? "button"} {...buttonProps}>{children}</button>;
}
