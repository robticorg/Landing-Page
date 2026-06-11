import { ecosystemItems } from "../../../../data/ecosystem";
import { Icon } from "../../../../icons/Icon";

export function CompatSection() {
  return (
    <section className="py-[30px] border-t border-line">
      <div className="wrap reveal">
        <div className="flex items-center gap-7 flex-wrap">
          <span className="font-mono text-[11px] tracking-[.14em] uppercase text-faint whitespace-nowrap">Coexists with</span>
          <div className="flex items-center gap-[26px] flex-wrap">
            {ecosystemItems.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-[9px] text-subtle text-[14px] transition-[color] duration-[180ms] [transition-timing-function:var(--ease)] hover:text-muted"
              >
                <Icon name={item.icon} className="w-[19px] h-[19px]" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
