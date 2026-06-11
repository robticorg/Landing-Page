import { Icon } from "../../../../icons/Icon";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import { workflowAfter, workflowBefore, workflowTerminal } from "../../HomePage.data";
import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";

function TerminalLine({ html }: { html: string }) {
  return <div className="whitespace-pre" dangerouslySetInnerHTML={{ __html: html || "&nbsp;" }} />;
}

export function WorkflowSection() {
  return (
    <section className="py-[104px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.workflow}>
      <div className="wrap">
        <SectionHeader
          index="04"
          label="Workflow"
          title="Clone. Open workspace. Start building."
          description="The fragmented developer morning - eight disconnected tools and manual setup - compressed into three commands."
        />

        <div className="grid grid-cols-2 gap-px mt-[52px] border border-line rounded-[14px] overflow-hidden bg-line reveal max-[760px]:grid-cols-1" data-d="1">
          <div className="bg-surface p-7">
            <div className="flex items-center gap-[10px] mb-[22px]">
              <span className="font-mono text-[12px] tracking-[.08em] uppercase text-subtle">Before Robtic</span>
              <span className="ml-auto font-mono text-[11.5px] text-faint">~ hours to onboard</span>
            </div>
            {workflowBefore.map((item) => (
              <div key={item} className="flex items-center gap-[11px] py-2 font-mono text-[13.5px] text-subtle">
                <Icon name="x" className="flex-none w-[15px] h-[15px] text-faint" />
                <span>{item}</span>
              </div>
            ))}
            <div className="mt-5 pt-4 border-t border-line font-mono text-[12px] text-faint">
              works on my machine - fails elsewhere
            </div>
          </div>

          <div className="bg-surface-2 p-7">
            <div className="flex items-center gap-[10px] mb-[22px]">
              <span className="font-mono text-[12px] tracking-[.08em] uppercase text-subtle">After Robtic</span>
              <span className="ml-auto font-mono text-[11.5px] text-green">{"<"} 60 seconds</span>
            </div>
            {workflowAfter.map((item) => (
              <div key={item} className="flex items-center gap-[11px] py-2 font-mono text-[13.5px] text-foreground">
                <Icon name="check" className="flex-none w-[15px] h-[15px] text-green" />
                <span>{item}</span>
              </div>
            ))}
            <div className="mt-5 pt-4 border-t border-line font-mono text-[12px] text-green">
              reproducible runtime, every machine, every time
            </div>
          </div>
        </div>

        <div className="mt-6 border border-line-2 rounded-[12px] overflow-hidden bg-surface reveal" data-d="2">
          <div className="flex items-center gap-[9px] h-10 px-[14px] border-b border-line bg-bg-1">
            <span className="flex gap-[7px]">
              <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
              <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
              <i className="w-[10px] h-[10px] rounded-full block bg-line-3 not-italic" />
            </span>
            <span className="font-mono text-[12px] text-subtle ml-[6px]">rtc - Robtic toolchain</span>
          </div>
          <div className="p-5 font-mono text-[13px] leading-[1.9] overflow-x-auto">
            {workflowTerminal.map((line, i) => <TerminalLine html={line} key={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
