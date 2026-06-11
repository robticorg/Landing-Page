import { communityStats } from "../../../../data/community";
import { Icon } from "../../../../icons/Icon";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";

export function CommunitySection() {
  return (
    <section className="py-[84px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.community}>
      <div className="wrap">
        <SectionHeader index="07" label="Community" />
        <div className="grid grid-cols-[1.2fr_1fr] gap-px mt-[52px] border border-line rounded-[14px] overflow-hidden bg-line reveal max-[760px]:grid-cols-1" data-d="1">
          <div className="bg-surface p-[40px_38px] flex flex-col">
            <h3 className="text-[26px] font-semibold tracking-[-0.02em]">Built in the open.</h3>
            <p className="text-muted text-[15.5px] leading-[1.6] mt-[14px] max-w-[42ch]">
              Robtic is being designed and built with the developers who'll use it. The Discord is where the roadmap is shaped, the Ticket Bot is supported, and early access lands first.
            </p>
          </div>

          <div className="bg-surface grid grid-rows-2">
            {communityStats.map((item) => (
              <div key={item.label} className="p-[26px_30px] first:border-b first:border-line">
                <span className="font-mono text-[11px] tracking-[.1em] uppercase text-faint flex items-center gap-2">
                  <Icon name={item.icon} className="w-[15px] h-[15px]" />
                  {item.label}
                </span>
                <div className="text-[30px] font-semibold tracking-[-0.02em] mt-[10px]">{item.value}</div>
                <div className="text-subtle text-[13px] mt-1">{item.summary}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
