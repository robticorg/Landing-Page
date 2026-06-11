import { Icon } from "../../../icons/Icon";
import { classNames } from "../../../utils/helpers/classNames";
import type { ToastController } from "../../../types/ui";

export function Toast({ message, visible }: Pick<ToastController, "message" | "visible">) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={classNames(
        "fixed left-1/2 bottom-7 -translate-x-1/2 z-[200] flex items-center gap-[10px]",
        "text-[13.5px] text-foreground font-mono",
        "px-4 py-[11px] rounded-[9px] border border-line-2 bg-surface-3",
        "shadow-[0_20px_50px_-20px_rgba(0,0,0,.7)] pointer-events-none",
        "transition-[opacity,transform] duration-[220ms] [transition-timing-function:var(--ease)]",
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4"
      )}
    >
      <Icon className="w-[15px] h-[15px] text-accent flex-none" name="info" />
      <span>{message}</span>
    </div>
  );
}
