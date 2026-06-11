import { Icon } from "../../icons/Icon";
import type { LegalPageContent } from "./LegalPage.types";

type LegalPageProps = { page: LegalPageContent };

export function LegalPage({ page }: LegalPageProps) {
  return (
    <main className="py-[60px] pb-[100px]">
      <div className="wrap">
        <div className="max-w-[760px]">
          <span className="font-mono text-[12px] font-medium tracking-[.08em] text-subtle inline-flex items-center gap-[10px]">
            <span className="text-accent">S</span>
            <span className="w-[22px] h-px bg-line-3" />
            {page.eyebrow}
          </span>
          <h1 className="text-[clamp(34px,5vw,52px)] font-semibold tracking-[-0.035em] mt-[18px] leading-[1.02]">{page.title}</h1>
          <div className="font-mono text-[12.5px] text-subtle mt-[18px] flex items-center gap-[10px] flex-wrap">
            <span>Last updated: {page.lastUpdated}</span>
            <span className="w-px h-3 bg-line-2" />
            <span>Effective: {page.effective}</span>
          </div>
          {/* <div className="flex gap-3 mt-[26px] px-[17px] py-[15px] max-w-[760px] border border-amber-dim bg-amber-dim rounded-[11px] text-[13.5px] text-muted leading-[1.55]">
            <Icon name="alert" className="w-[18px] h-[18px] text-amber flex-none mt-[1px]" />
            <span><b className="text-foreground font-semibold">{page.draftLabel}</b> {page.draftText}</span>
          </div> */}
        </div>

        <div className="grid grid-cols-[210px_1fr] gap-[60px] mt-[46px] pt-[42px] border-t border-line items-start max-[880px]:grid-cols-1 max-[880px]:gap-[30px]">
          <aside className="sticky top-[88px] max-[880px]:static max-[880px]:hidden">
            <div className="font-mono text-[10.5px] tracking-[.12em] uppercase text-faint mb-[14px]">On this page</div>
            {page.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block text-[13px] text-subtle py-[6px] leading-[1.35] transition-[color] duration-[140ms] [transition-timing-function:var(--ease)] hover:text-foreground"
              >
                {Number(section.number)}. {section.title}
              </a>
            ))}
          </aside>

          <article className="max-w-[720px] min-w-0">
            {page.sections.map((section) => (
              <section key={section.id} id={section.id} className="mb-[38px] last:mb-0 [scroll-margin-top:96px]">
                <h2 className="text-[20px] font-semibold tracking-[-0.015em] flex items-baseline gap-[13px]">
                  <span className="font-mono text-[13px] text-accent flex-none">{section.number}</span>
                  {section.title}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-muted text-[15px] leading-[1.72] mt-[13px]">{p}</p>
                ))}
                {section.bullets ? (
                  <ul className="mt-[13px] pl-[22px]">
                    {section.bullets.map((b) => (
                      <li key={b} className="text-muted text-[15px] leading-[1.7] mt-[7px]">{b}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
