type SectionHeaderProps = {
  index: string;
  label: string;
  title?: string;
  description?: string;
};

export function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-[640px] reveal">
      <span className="font-mono text-[12px] font-medium tracking-[.08em] text-subtle inline-flex items-center gap-[10px]">
        <span className="text-accent">{index}</span>
        <span className="w-[22px] h-px bg-line-3" />
        {label}
      </span>
      {title ? (
        <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold leading-[1.06] tracking-[-0.025em] mt-5 text-foreground">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-muted text-[17px] leading-[1.6] mt-[18px] max-w-[560px]">{description}</p>
      ) : null}
    </div>
  );
}
