export function SystemBar() {
  return (
    <div className="border-b border-line bg-bg-1 font-mono text-[11.5px] text-subtle">
      <div className="wrap h-[34px] flex items-center gap-5">
        <span className="inline-flex items-center gap-2"><b className="text-muted font-medium">robtic</b></span>
        <span className="w-px h-[13px] bg-line-2 max-[760px]:hidden" />
        <span className="inline-flex items-center gap-2 max-[760px]:hidden">platform <b className="text-muted font-medium">v0.1.0</b></span>
        <span className="w-px h-[13px] bg-line-2 max-[760px]:hidden" />
        <span className="inline-flex items-center gap-2">
          <span className="w-[6px] h-[6px] rounded-full bg-green shadow-[0_0_0_3px_var(--color-green-dim)]" />
          build <b className="text-muted font-medium">passing</b>
        </span>
        <span className="ml-auto" />
        <span className="inline-flex items-center gap-2 max-[760px]:hidden">local-first runtime orchestration</span>
      </div>
    </div>
  );
}
