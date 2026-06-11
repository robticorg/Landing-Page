import { Icon } from "../../../../icons/Icon";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import { docsCode } from "../../HomePage.data";
import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";

export function DocsSection() {
  return (
    <section className="py-[84px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.docs}>
      <div className="wrap">
        <SectionHeader
          index="05"
          label="Documentation"
          title="Command-first docs, built for developer experience."
          description="Clear, searchable, and honest about what runs where. Everything you need to adopt Robtic alongside your existing stack."
        />
        <div className="mt-[52px] border border-line-2 overflow-hidden bg-surface grid grid-cols-[228px_1fr] reveal max-[760px]:grid-cols-1" data-d="1">
          <aside className="border-r border-line p-5 bg-bg-1 max-[760px]:hidden">
            <div className="flex items-center gap-[9px] text-[13px] text-subtle px-[11px] py-2 rounded-[8px] border border-line-2 bg-surface mb-[18px]">
              <Icon name="search" className="w-[14px] h-[14px]" />
              Search docs
              <kbd className="ml-auto text-[10px] px-[6px] py-[2px] border border-line-2 text-faint font-mono">CmdK</kbd>
            </div>
            {[
              { group: "Getting started", links: ["Introduction", "Installation", "Quick start"] },
              { group: "Toolchain - RTC", links: ["Project lifecycle", "Modules & templates"] },
              { group: "Runtime - RTE", links: ["Workspaces", "Docker integration"] },
            ].map(({ group, links }) => (
              <div key={group}>
                <div className="font-mono text-[10px] tracking-[.12em] uppercase text-faint mt-4 mb-[7px] pl-[10px]">{group}</div>
                {links.map((link) => (
                  <a
                    key={link}
                    href="#docs"
                    className={link === "Quick start"
                      ? "docs-link-active block text-[13.5px] px-[10px] py-[6px] transition-[background,color] duration-[140ms]"
                      : "block text-[13.5px] text-subtle px-[10px] py-[6px] transition-[background,color] duration-[140ms] hover:bg-surface-2 hover:text-muted"
                    }
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </aside>

          <div className="p-[30px_36px] min-w-0">
            <div className="font-mono text-[12px] text-faint mb-4">
              Getting started <b className="text-subtle font-medium">/</b> Quick start
            </div>
            <h3 className="text-[23px] font-semibold tracking-[-0.02em]">Run any project in under 60 seconds</h3>
            <p className="text-muted text-[15px] mt-3 leading-[1.62] max-w-[560px]">
              After cloning a repository that includes a <code className="font-mono">.robtic/</code> directory, the runtime detects the workspace and brings the full environment up in a single command.
            </p>
            <div className="mt-[22px] border border-line rounded-[10px] bg-bg-1 font-mono text-[13px] p-[18px_20px] leading-[1.9] overflow-x-auto">
              {docsCode.map((line, i) => (
                <div key={i} dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }} />
              ))}
            </div>
            <div className="mt-5 flex gap-3 p-[14px_16px] rounded-[10px] border border-line-2 bg-surface-2">
              <Icon name="info" className="w-[17px] h-[17px] text-accent flex-none mt-[1px]" />
              <p className="text-[13.5px] text-muted leading-[1.55]">
                <b className="text-foreground font-semibold">Local-first by design.</b>{" "}
                Core workflows run entirely on your machine - offline-capable, no cloud dependency. Every command is shown before it runs; nothing executes silently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
