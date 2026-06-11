import { Icon } from "../../../../icons/Icon";
import { classNames } from "../../../../utils/helpers/classNames";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import { ltsPoints, releases } from "../../HomePage.data";
import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";

export function LtsSection() {
  const n = releases.length;

  return (
    <section className="py-[84px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.roadmap}>
      <div className="wrap">
        <SectionHeader index="03" label="Long-term support" />
        <div className="grid grid-cols-[1fr_1.15fr] gap-16 mt-[52px] items-start reveal max-[1080px]:grid-cols-1 max-[1080px]:gap-10" data-d="1">
          <div>
            <h2 className="text-[clamp(26px,3.2vw,38px)] font-semibold tracking-[-0.025em] leading-[1.08]">Built for long-term stability.</h2>
            <p className="text-muted text-[16px] leading-[1.62] mt-[18px] max-w-[42ch]">
              Infrastructure you build a workflow on has to be there in five years. Robtic ships on a predictable channel - each version stable before the next begins.
            </p>
            <ul className="list-none mt-[26px]">
              {ltsPoints.map((point) => (
                <li key={point} className="flex gap-3 items-start py-[11px] border-t border-line first:border-t-0 text-[14.5px] text-muted">
                  <span className="text-accent flex-none mt-0.5"><Icon name="check" className="w-[15px] h-[15px] block" /></span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-line-2 rounded-[12px] overflow-hidden bg-surface">
            <div className="flex items-center gap-[10px] h-10 px-4 border-b border-line bg-bg-1 font-mono text-[12px] text-subtle">
              release channel
              <span className="ml-auto text-muted">stable</span>
            </div>
            <div className="py-2">
              {releases.map((release, i) => (
                <div
                  key={release.version}
                  className={classNames(
                    "grid grid-cols-[26px_1fr_auto] gap-[14px] items-center px-[18px] py-[14px] relative",
                    i === 0 && "rel-first",
                    i === n - 1 && "rel-last",
                    release.className === "current" && "rel-current",
                    release.className === "lts" && "rel-lts"
                  )}
                >
                  <div className="rel-rail">
                    <span className="rel-node w-[11px] h-[11px] rounded-full bg-surface border-2 border-line-3 z-[1]" />
                  </div>
                  <div className="font-mono text-[13.5px] text-foreground">
                    {release.version}
                    <small className="block text-subtle text-[12px] mt-0.5 font-sans">{release.summary}</small>
                  </div>
                  <span className="rel-tag font-mono text-[10.5px] tracking-[.06em] px-[9px] py-[3px] rounded-[5px] border border-line-2 text-subtle">
                    {release.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
