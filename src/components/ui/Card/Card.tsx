import { classNames } from "../../../utils/helpers/classNames";
import type { CardProps } from "./Card.types";

export function Card({ children, className }: CardProps) {
  return <article className={classNames("cell", className)}>{children}</article>;
}
