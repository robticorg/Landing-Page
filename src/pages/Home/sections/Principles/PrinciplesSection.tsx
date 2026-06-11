import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import { principles } from "../../HomePage.data";

export function PrinciplesSection() {
  return (
    <section className="py-[84px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.why}>
      <div className="wrap">
        <SectionHeader index="02" label="Principles" title="Why Robtic is built the way it is." />
        <div className="mt-[52px] border-t border-line reveal" data-d="1">
          {principles.map(([number, heading, copy]) => (
            <div
              key={number}
              className="grid grid-cols-[64px_1fr_1.1fr] gap-8 items-start py-[34px] border-b border-line max-[760px]:grid-cols-[40px_1fr]"
            >
              <span className="font-mono text-[13px] text-accent pt-1">{number}</span>
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{heading}</h3>
              <p className="text-muted text-[15px] leading-[1.6] max-[760px]:col-start-2">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
