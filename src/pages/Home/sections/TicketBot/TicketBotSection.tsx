import { Icon } from "../../../../icons/Icon";
import { classNames } from "../../../../utils/helpers/classNames";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import { ticketRows } from "../../HomePage.data";
import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";

export function TicketBotSection() {
  return (
    <section className="py-[84px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.ticketBot}>
      <div className="wrap">
        <SectionHeader index="06" label="In development" />
        <div className="grid grid-cols-[.9fr_1.1fr] gap-[60px] items-center mt-2 reveal max-[880px]:grid-cols-1 max-[880px]:gap-10" data-d="1">
          <div>
            <h2 className="text-[clamp(26px,3.2vw,38px)] font-semibold tracking-[-0.025em] leading-[1.08] mt-5">Robtic Public Ticket Bot</h2>
            <p className="text-muted text-[16px] mt-[18px] max-w-[44ch] leading-[1.6]">
              A modern Discord ticket system for communities and support teams - and the first public product being built on Robtic infrastructure.
            </p>
            <div className="flex gap-[11px] mt-[22px] text-[13.5px] text-subtle items-start">
              <Icon name="spark" className="w-4 h-4 text-green flex-none mt-0.5" />
              <span>In active development - the proving ground for the runtime, auth, and data layers the rest of the platform is built on. Preview shown below.</span>
            </div>
          </div>

          <div className="border border-line-2 rounded-[12px] overflow-hidden bg-surface shadow-[0_40px_100px_-60px_rgba(0,0,0,.9)]">
            <div className="flex items-center gap-[11px] h-[42px] px-[15px] border-b border-line bg-bg-1">
              <span className="flex gap-[7px]">
                <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
                <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
                <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
              </span>
              <span className="font-mono text-[12.5px] text-muted">tickets - overview</span>
              <span className="ml-auto font-mono text-[11.5px] text-amber inline-flex items-center gap-[7px]">
                <span className="w-[6px] h-[6px] rounded-full bg-amber shadow-[0_0_0_3px_var(--color-amber-dim)]" />
                preview
              </span>
            </div>

            <div className="grid grid-cols-3 border-b border-line">
              {[
                { k: "Open", v: "24" },
                { k: "Resolved", v: "1,480" },
                { k: "First reply", v: "4m" },
              ].map((stat) => (
                <div key={stat.k} className="px-[18px] py-4 border-r border-line last:border-r-0">
                  <span className="block font-mono text-[10px] tracking-[.1em] uppercase text-faint">{stat.k}</span>
                  <span className="block text-[24px] font-semibold tracking-[-0.02em] mt-[6px]">{stat.v}</span>
                </div>
              ))}
            </div>

            <ul className="list-none">
              {ticketRows.map((row) => (
                <li
                  key={row.id}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-[14px] px-[18px] py-[13px] border-b border-line last:border-b-0 max-[760px]:grid-cols-[auto_1fr_auto]"
                >
                  <span className="font-mono text-[12px] text-faint">{row.id}</span>
                  <span className="text-[13.5px] text-foreground">{row.subject}</span>
                  <span className={classNames(
                    "font-mono text-[11px] px-[9px] py-[3px] rounded-[5px] inline-flex items-center gap-[6px] whitespace-nowrap",
                    "pill-" + row.statusClass
                  )}>
                    <span className="pill-dt w-[6px] h-[6px] rounded-full" />
                    {row.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
