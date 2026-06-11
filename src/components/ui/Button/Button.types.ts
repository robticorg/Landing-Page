import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "solid" | "ghost";

type BaseButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

export type ButtonProps =
  | (BaseButtonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  | (BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined });
