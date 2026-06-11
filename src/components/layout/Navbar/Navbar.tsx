import { Icon } from "../../../icons/Icon";
import { navigationItems, SOON_MESSAGE } from "../../../constants/navigation";
import { routes } from "../../../constants/routes";
import { classNames } from "../../../utils/helpers/classNames";
import { useNavbar } from "../../../hooks/useNavbar";
import type { ToastController } from "../../../types/ui";

type NavbarProps = { toast: ToastController };

export function Navbar({ toast }: NavbarProps) {
  const { collapsed, mobileOpen, toggleMobile, closeMobile } = useNavbar();

  const showSoon = () => { closeMobile(); toast.showToast(SOON_MESSAGE); };

  return (
    <header
      id="nav"
      className={classNames(
        "sticky top-0 z-[60] border-line",
        "transition-[background,border-color] duration-[250ms] [transition-timing-function:var(--ease)]",
        collapsed ? "" : "bg-[rgba(8,9,11,.86)]"
      )}
    >
      <div className={classNames(
        "flex items-center transition-[height] duration-[200ms] [transition-timing-function:var(--ease)]",
        collapsed && !mobileOpen ? "h-[52px]" : "h-[60px]"
      )}>

        <div className="flex-1 flex items-center">
          <a
            className="flex items-center gap-[10px] shrink-0 pl-gut max-[760px]:pl-gut-sm"
            href={routes.home}
            aria-label="Robtic home"
          >
            <span className={classNames(
              "grid place-items-center transition-[width,height] duration-[200ms] [transition-timing-function:var(--ease)]",
              collapsed && !mobileOpen ? "w-[60px] h-[60px]" : "w-[40px] h-[40px]"
            )}>
              <img
                src="https://raw.githubusercontent.com/robticorg/assets/refs/heads/main/images/logo/Robtic_Logo_without_bacbackground.png"
                alt="Robtic"
                className={classNames(
                  "transition-[width,height] duration-[200ms] [transition-timing-function:var(--ease)]",
                  collapsed && !mobileOpen ? "w-[60px] h-[60px]" : "w-[40px] h-[40px]"
                )}
              />
            </span>
            <span className={classNames(
              "text-[16.5px] font-semibold tracking-[-0.02em] transition-[opacity,width] duration-[200ms] [transition-timing-function:var(--ease)]",
              collapsed && !mobileOpen ? "hidden" : "inline"
            )}>
              Robtic
            </span>
          </a>
        </div>

        <nav className={classNames(
          "flex items-center gap-0.5 max-[920px]:hidden",
          collapsed && "hidden"
        )}>
          {navigationItems.map((item) => item.soon ? (
            <button
              key={item.label}
              className="text-[14px] text-muted px-3 py-[7px] rounded-[7px] inline-flex items-center gap-[6px] transition-[color,background] duration-[150ms] [transition-timing-function:var(--ease)] hover:text-foreground hover:bg-surface-2"
              type="button"
              onClick={showSoon}
            >
              {item.label}
            </button>
          ) : (
            <a
              key={item.label}
              className="text-[14px] text-muted px-3 py-[7px] rounded-[7px] inline-flex items-center gap-[6px] transition-[color,background] duration-[150ms] [transition-timing-function:var(--ease)] hover:text-foreground hover:bg-surface-2"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex-1 flex items-center justify-end gap-[14px] pr-gut max-[760px]:pr-gut-sm">
          <span className={classNames(
            "font-mono text-[11.5px] text-subtle inline-flex items-center gap-[7px] max-[920px]:hidden",
            collapsed && "hidden"
          )}>
            <span className="w-[6px] h-[6px] rounded-full bg-green shadow-[0_0_0_3px_var(--color-green-dim)]" />
            systems operational
          </span>
          <a
            className={classNames(
              "inline-flex items-center gap-[9px] text-[14px] font-medium px-4 h-[38px] rounded-[8px] border",
              "text-white bg-accent border-white/[.16] hover:bg-[#5d9af9]",
              "transition-[background,border-color,color] duration-[180ms] [transition-timing-function:var(--ease)] whitespace-nowrap",
              "max-[920px]:hidden"
            )}
            href={routes.join}
          >
            <Icon name="discord" className="w-[18px] h-[18px]" />
            Join Discord
          </a>
          <button
            className="hidden max-[920px]:flex w-[36px] h-[36px] items-center justify-center flex-col gap-[5px] rounded-[8px] flex-shrink-0 transition-[background] duration-[150ms] hover:bg-surface-2"
            type="button"
            onClick={toggleMobile}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
          >
            <span className={classNames(
              "block w-[18px] h-[1.5px] bg-muted rounded-[2px] transition-[transform,opacity,width] duration-[220ms] [transition-timing-function:var(--ease)]",
              mobileOpen ? "translate-y-[6.5px] rotate-45" : ""
            )} />
            <span className={classNames(
              "block h-[1.5px] bg-muted rounded-[2px] transition-[transform,opacity,width] duration-[180ms] [transition-timing-function:var(--ease)]",
              mobileOpen ? "opacity-0 w-0" : "w-[18px]"
            )} />
            <span className={classNames(
              "block w-[18px] h-[1.5px] bg-muted rounded-[2px] transition-[transform,opacity,width] duration-[220ms] [transition-timing-function:var(--ease)]",
              mobileOpen ? "-translate-y-[6.5px] -rotate-45" : ""
            )} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="flex flex-col border-t border-line bg-[rgba(8,9,11,.97)] backdrop-blur-[12px] px-gut pb-5 pt-[6px] max-[760px]:px-gut-sm"
          aria-label="Mobile navigation"
        >
          {navigationItems.map((item) => item.soon ? (
            <button
              key={item.label}
              className="w-full text-left text-[15px] text-muted px-1 py-[14px] border-b border-line last:border-b-0 transition-[color] duration-[150ms] hover:text-foreground"
              type="button"
              onClick={showSoon}
            >
              {item.label}
            </button>
          ) : (
            <a
              key={item.label}
              className="text-[15px] text-muted px-1 py-[14px] border-b border-line last:border-b-0 transition-[color] duration-[150ms] hover:text-foreground"
              href={item.href}
              onClick={closeMobile}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mt-4 w-full inline-flex items-center justify-center gap-[9px] text-[15px] font-medium h-[44px] rounded-[8px] border text-white bg-accent border-white/[.16] hover:bg-[#5d9af9] transition-[background] duration-[180ms]"
            href={routes.join}
            onClick={closeMobile}
          >
            <Icon name="discord" className="w-[18px] h-[18px]" />
            Join Discord
          </a>
        </nav>
      )}
    </header>
  );
}
