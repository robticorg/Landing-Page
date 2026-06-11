import { footerColumns, SOON_MESSAGE } from "../../../constants/navigation";
import { routes } from "../../../constants/routes";
import { Icon } from "../../../icons/Icon";
import type { IconName } from "../../../icons/icons.data";
import type { ToastController } from "../../../types/ui";
import { getCurrentYear } from "../../../utils/formatters/currentYear";

const socials: Array<{ icon: IconName; label: string, href: string }> = [
  { icon: "github",  label: "GitHub", href: "https://github.com/robticorg"  },
  { icon: "reddit",  label: "Reddit", href: "#"  },
  { icon: "discord", label: "Discord", href: "https://discord.gg/3vfqhtgZM5" },
  { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@robo_38" },
];

type FooterProps = { toast: ToastController };

export function Footer({ toast }: FooterProps) {
  const showSoon = () => toast.showToast(SOON_MESSAGE);

  return (
    <footer className="border-t border-line pt-14 pb-9" id="about">
      <div className="wrap">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-10 max-[760px]:grid-cols-[1fr_1fr]">
          <div>
            <a href={routes.home} className="flex items-center gap-[10px] mb-4">
              <span className="w-[75px] h-[75px] grid place-items-center">
                <img src="https://raw.githubusercontent.com/robticorg/assets/refs/heads/main/images/logo/Robtic_Logo_without_bacbackground.png" alt="Robtic" className="w-[75px] h-[75px]" />
              </span>
              <span className="text-[16.5px] font-semibold tracking-[-0.02em]">Robtic</span>
            </a>
            <p className="text-subtle text-[14px] max-w-[320px] leading-[1.6]">
              The operational layer between developers and their local environments. Reducing friction between code, runtime, environments, and execution.
            </p>
            <div className="flex gap-[10px] mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  className="w-[34px] h-[34px] border border-line-2 rounded-[8px] grid place-items-center text-subtle transition-[color,border-color,background] duration-[160ms] [transition-timing-function:var(--ease)] hover:text-foreground hover:border-line-3 hover:bg-surface-2"
                >
                  <Icon name={s.icon} className="w-[17px] h-[17px]" />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h5 className="font-mono text-[11px] tracking-[.12em] uppercase text-faint mb-[14px]">{column.title}</h5>
              {column.links.map((link) => link.soon ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={showSoon}
                  className="block text-left text-muted text-[14px] py-[6px] transition-[color] duration-[140ms] hover:text-foreground w-full"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-muted text-[14px] py-[6px] transition-[color] duration-[140ms] hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 pt-[22px] border-t border-line flex items-center justify-between gap-4 flex-wrap text-faint text-[13px] font-mono">
          <span>{getCurrentYear()} Robtic - Developer infrastructure</span>
          <span className="inline-flex items-center gap-2">
            <span className="w-[6px] h-[6px] rounded-full bg-green shadow-[0_0_0_3px_var(--color-green-dim)]" />
            All systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}
