import { HOME_SECTION_IDS } from "../../HomePage.constants";

export function FinalCtaSection() {
  return (
    <section className="py-[104px] border-t border-line text-center max-[760px]:py-[72px]" id={HOME_SECTION_IDS.join}>
      <div className="wrap reveal">
        <span className="font-mono text-[12px] font-medium tracking-[.08em] text-subtle inline-flex items-center gap-[10px] justify-center">
          <span className="text-accent">{"->"}</span>
          <span className="w-[22px] h-px bg-line-3" />
          Get involved
        </span>
        <h2 className="text-[clamp(30px,4.2vw,52px)] font-semibold tracking-[-0.035em] mt-[22px] leading-[1.02]">
          Build your workflow on something<br />that will still be here.
        </h2>
        <p className="text-muted text-[17px] mt-[18px] max-w-[48ch] mx-auto">
          Robtic is being built in the open. The Discord is where it happens - follow along, use the Ticket Bot, and shape what comes next.
        </p>
      </div>
    </section>
  );
}
