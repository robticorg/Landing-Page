import { PRODUCT_COUNT } from "../../../../constants/products";
import { productCells } from "../../../../data/products";
import { Icon } from "../../../../icons/Icon";
import { classNames } from "../../../../utils/helpers/classNames";
import { HOME_SECTION_IDS } from "../../HomePage.constants";
import type { ProductSurface } from "../../HomePage.types";
import { SectionHeader } from "../../../../components/ui/SectionHeader/SectionHeader";

function SurfaceItem({ item }: { item: ProductSurface }) {
  if (item.kind === "terminal") {
    return <div className="whitespace-pre" dangerouslySetInnerHTML={{ __html: item.html }} />;
  }

  if (item.kind === "service") {
    return (
      <div className="flex items-center gap-[10px] py-1 font-mono text-[12.5px] text-muted">
        <span className="w-[7px] h-[7px] rounded-full flex-none bg-green" />
        {item.name}
        <span className="ml-auto text-faint text-[11.5px]">{item.meta}</span>
      </div>
    );
  }

  return (
    <div className={classNames("flex items-center gap-[9px] py-[3px] font-mono text-[12.5px]", item.directory ? "text-muted" : "text-subtle")}>
      <Icon name={item.directory ? "folder" : "file"} className={classNames("w-[13px] h-[13px] flex-none", item.directory ? "text-accent" : "text-faint")} />
      {item.name}
      {item.meta ? <span className="ml-auto text-faint text-[11px]">{item.meta}</span> : null}
    </div>
  );
}

export function ProductsSection() {
  return (
    <section className="py-[104px] border-t border-line max-[760px]:py-[72px]" id={HOME_SECTION_IDS.system}>
      <div className="wrap">
        <SectionHeader
          index="01"
          label="The system"
          title="Four parts of one runtime platform."
          description="Each component is useful on its own and sharper together. This is the surface Robtic gives you - not a marketing diagram."
        />
        <div
          className="grid grid-cols-6 gap-px mt-[52px] border border-line rounded-[14px] overflow-hidden bg-line reveal max-[1080px]:grid-cols-4 max-[760px]:grid-cols-1"
          data-d="1"
        >
          {productCells.map((cell) => (
            <article
              key={cell.name}
              className={classNames(
                "bg-surface p-[26px_26px_0] flex flex-col min-h-[300px] relative transition-[background] duration-[200ms] [transition-timing-function:var(--ease)] hover:bg-surface-2",
                cell.className
              )}
            >
              <div className="flex items-baseline gap-3">
                <span className="text-[18px] font-semibold tracking-[-0.01em]">{cell.name}</span>
                <span className="font-mono text-[11px] text-faint ml-auto">{cell.index} / 0{PRODUCT_COUNT}</span>
              </div>
              <div className="font-mono text-[12px] text-accent-lt mt-[5px]">{cell.role}</div>
              <div className="text-muted text-[14px] leading-[1.55] mt-3 max-w-[42ch]">{cell.description}</div>
              <span className={classNames(
                "font-mono text-[11px] tracking-[.04em] px-2 py-[3px] rounded-[5px] border self-start mt-[14px]",
                cell.experimental
                  ? "text-amber border-amber-dim bg-amber-dim"
                  : "text-subtle border-line-2"
              )}>
                {cell.status}
              </span>
              <div className="mt-5 -mx-[26px] border-t border-line bg-bg-1 px-[26px] py-4 font-mono text-[12.5px] leading-[1.8] flex-1 overflow-hidden">
                {cell.surface.map((item, i) => <SurfaceItem item={item} key={i} />)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
