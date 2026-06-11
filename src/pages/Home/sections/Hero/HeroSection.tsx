import { Icon } from "../../../../icons/Icon";
import type { ConsoleViewId } from "../../HomePage.types";
import { consoleSidebar, consoleViews, errorViews, heroMeta, terminalLines } from "./HeroSection.data";
import { useHeroConsoleState } from "./HeroSection.state";
import type { ServiceStatus } from "./HeroSection.types";
import { classNames } from "../../../../utils/helpers/classNames";

function TerminalLine({ html }: { html: string }) {
  return <div className="whitespace-pre" dangerouslySetInnerHTML={{ __html: html || "&nbsp;" }} />;
}

function TreeLine({ name, directory, meta }: { name: string; directory?: boolean; meta?: string }) {
  return (
    <div className={classNames("flex items-center gap-[9px] py-[3px] font-mono text-[12.5px]", directory ? "text-muted" : "text-subtle")}>
      <Icon name={directory ? "folder" : "file"} className={classNames("w-[13px] h-[13px] flex-none", directory ? "text-accent" : "text-faint")} />
      {name}
      {meta ? <span className="ml-auto text-faint text-[11px]">{meta}</span> : null}
    </div>
  );
}

function StopIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true">
      <rect width="8" height="8" rx="1.5" />
    </svg>
  );
}

function RestartIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.5 6A4.5 4.5 0 1 1 7.5 2" />
      <path d="M7.5 0v3H10.5" />
    </svg>
  );
}

function ConsoleSidebar({
  activeView, onSelect, statuses, restarting, onRestart, onStop,
}: {
  activeView: ConsoleViewId;
  onSelect: (v: ConsoleViewId) => void;
  statuses: Record<string, ServiceStatus>;
  restarting: Set<string>;
  onRestart: (id: string) => void;
  onStop: (id: string) => void;
}) {
  return (
    <aside className="console-side-panel border-r border-line py-4 bg-bg-1">
      <div className="font-mono text-[10px] tracking-[.14em] uppercase text-faint px-4 mb-2 flex items-baseline justify-between">
        Services <span className="text-[9.5px] tracking-[.06em] opacity-80 normal-case">inspect</span>
      </div>
      {consoleSidebar.services.map((item) => {
        const id = item.view as string;
        const status = statuses[id] ?? "pending";
        const isRestarting = restarting.has(id);
        const isActive = activeView === item.view;

        const dotClass = isRestarting
          ? "bg-amber amber-glow"
          : status === "running"
          ? "bg-green live-glow"
          : status === "error"
          ? "bg-red red-glow"
          : "bg-faint";

        return (
          <div key={item.label} className="relative flex items-center group">
            <button
              type="button"
              onClick={() => item.view && onSelect(item.view)}
              className={classNames(
                "cs-row-clk flex-1 text-left flex items-center gap-[10px] pl-4 pr-[52px] py-[6px] font-mono text-[12.5px]",
                status === "pending" ? "text-faint" : "text-muted",
                isActive && "cs-row-active"
              )}
            >
              <span className={classNames("w-[7px] h-[7px] rounded-full flex-none transition-[background,box-shadow] duration-500", dotClass)} />
              {item.label}
              <span className={classNames("cs-port ml-auto text-[11.5px]", status === "pending" ? "text-faint/50" : "text-faint")}>{item.port}</span>
            </button>
            <div className="absolute right-3 flex items-center">
              {status === "pending" ? null : isRestarting ? (
                <span className="font-mono text-[10px] text-amber opacity-70">…</span>
              ) : status === "error" ? (
                <button
                  type="button"
                  onClick={() => onRestart(id)}
                  title="Restart service"
                  className="text-amber opacity-60 hover:opacity-100 transition-opacity duration-[140ms] p-[3px]"
                >
                  <RestartIcon />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onStop(id)}
                  title="Stop service"
                  className="text-faint opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity duration-[140ms] p-[3px]"
                >
                  <StopIcon />
                </button>
              )}
            </div>
          </div>
        );
      })}

      <div className="font-mono text-[10px] tracking-[.14em] uppercase text-faint px-4 mt-[14px] mb-2 flex items-baseline justify-between">
        Workspace <span className="text-[9.5px] tracking-[.06em] opacity-80 normal-case">open</span>
      </div>
      {consoleSidebar.workspace.map((item) => {
        const isActive = activeView === item.view;
        const base = "flex items-center gap-[10px] px-4 py-[6px] font-mono text-[12.5px] text-subtle";
        const icon = (
          <Icon
            name={item.directory ? "folder" : "file"}
            className={classNames("w-[14px] h-[14px] flex-none", item.directory ? "text-accent" : "text-faint")}
          />
        );
        return item.view ? (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelect(item.view!)}
            className={classNames("cs-row-clk w-full text-left", base, isActive && "cs-row-active")}
          >
            {icon} {item.label}
            <span className="cs-chev ml-2 text-accent opacity-0 font-mono transition-opacity duration-[140ms]">{">"}</span>
          </button>
        ) : (
          <div key={item.label} className={base}>{icon} {item.label}</div>
        );
      })}
    </aside>
  );
}

function ConsoleMain({
  activeView, onBack, shownLines, typingHtml, animDone, statuses, restarting, onRestart,
}: {
  activeView: ConsoleViewId;
  onBack: () => void;
  shownLines: string[];
  typingHtml: string | null;
  animDone: boolean;
  statuses: Record<string, ServiceStatus>;
  restarting: Set<string>;
  onRestart: (id: string) => void;
}) {
  if (activeView === "terminal") {
    return (
      <div className="p-[18px_20px] font-mono text-[13px] leading-[1.85] overflow-x-auto bg-surface">
        {shownLines.map((line, i) => <TerminalLine html={line} key={i} />)}
        {typingHtml !== null ? (
          <div className="whitespace-pre">
            <span dangerouslySetInnerHTML={{ __html: typingHtml }} />
            <span className="cursor-blink inline-block w-[7px] h-[13px] bg-muted/60 align-middle ml-px" />
          </div>
        ) : !animDone ? (
          <span className="cursor-blink inline-block w-[7px] h-[13px] bg-muted/60 align-middle ml-px" />
        ) : null}
        {animDone && <TerminalLine html={terminalLines[11]} key="tip" />}
      </div>
    );
  }

  const id = activeView as string;
  const svcStatus = statuses[id];
  const isRestarting = restarting.has(id);

  const backBtn = (
    <button
      type="button"
      onClick={onBack}
      className="font-mono text-[12px] text-accent-lt inline-flex items-center gap-[7px] py-[5px] px-[11px] border border-line-2 rounded-[7px] transition-[background,color,border-color] duration-[150ms] [transition-timing-function:var(--ease)] hover:bg-surface-2 hover:text-foreground hover:border-line-3"
    >
      {"<"} terminal
    </button>
  );

  if (svcStatus === "pending") {
    return (
      <div className="p-[18px_20px] font-mono text-[13px] leading-[1.85] overflow-x-auto bg-surface">
        <div className="flex items-center gap-[14px] mb-[14px] pb-[13px]">
          {backBtn}
          <span className="font-mono text-[12px] text-faint">{id} / starting…</span>
        </div>
        <div className="text-faint text-[12.5px] flex items-center gap-[8px]">
          <span className="cursor-blink inline-block w-[7px] h-[13px] bg-faint/50 align-middle" />
          waiting for service to start…
        </div>
      </div>
    );
  }

  if (isRestarting) {
    return (
      <div className="p-[18px_20px] font-mono text-[13px] leading-[1.85] overflow-x-auto bg-surface">
        <div className="flex items-center gap-[14px] mb-[14px] pb-[13px] border-b border-line">
          {backBtn}
          <span className="font-mono text-[12px] text-amber">{id} / restarting…</span>
        </div>
        <div className="text-amber/70 text-[12.5px] flex items-center gap-[8px]">
          <span className="amber-glow inline-block w-[7px] h-[7px] rounded-full bg-amber flex-none" />
          service is restarting, stand by…
        </div>
      </div>
    );
  }

  const showError = svcStatus === "error" && !!errorViews[id];
  const view = showError ? errorViews[id] : consoleViews[activeView];

  return (
    <div className="p-[18px_20px] font-mono text-[13px] leading-[1.85] overflow-x-auto bg-surface">
      <div className="flex items-center gap-[14px] mb-[14px] pb-[13px] border-b border-line">
        {backBtn}
        <span className="font-mono text-[12px] text-subtle">{view.crumb}</span>
        {showError && (
          <button
            type="button"
            onClick={() => onRestart(id)}
            className="ml-auto inline-flex items-center gap-[7px] font-mono text-[11.5px] text-amber border border-amber-dim bg-amber-dim px-[11px] py-[5px] rounded-[7px] transition-[opacity] duration-[150ms] hover:opacity-80"
          >
            <RestartIcon /> re-run
          </button>
        )}
      </div>

      {showError ? (
        view.lines?.map((line, i) => <TerminalLine html={line} key={i} />)
      ) : "rows" in view && view.rows ? (
        <table className="font-mono text-[12.5px] w-full border-collapse">
          <thead>
            <tr>
              {["id", "subject", "status", "created"].map((h) => (
                <th key={h} className="text-left text-faint font-medium text-[10.5px] tracking-[.05em] uppercase pb-[9px] pr-[14px] border-b border-line whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {view.rows?.map((row) => (
              <tr key={row.id}>
                <td className="py-[7px] pr-[14px] text-muted border-b border-line whitespace-nowrap">{row.id}</td>
                <td className="py-[7px] pr-[14px] text-muted border-b border-line whitespace-nowrap">{row.subject}</td>
                <td className="py-[7px] pr-[14px] border-b border-line whitespace-nowrap">
                  <span className={row.status === "open" ? "t-ok" : row.status === "closed" ? "t-dim" : "t-fl"}>{row.status}</span>
                </td>
                <td className="py-[7px] pr-[14px] text-subtle border-b border-line whitespace-nowrap t-dim">{row.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {"lines" in view && !showError && view.lines?.map((line, i) => <TerminalLine html={line} key={i} />)}
      {"tree" in view && view.tree?.map((line) => <TreeLine key={line.name} {...line} />)}
    </div>
  );
}

function HeroConsole() {
  const {
    activeView,
    inspectView,
    resetView,
    sidebarOpen,
    toggleSidebar,
    shownLines,
    typingHtml,
    animDone,
    serviceStatuses,
    restarting,
    restartService,
    stopService,
    readyTime,
    badge,
  } = useHeroConsoleState();

  return (
    <div className="mt-16 reveal" data-d="2">
      <div className="border border-line-2 rounded-[12px] overflow-hidden bg-surface shadow-[0_40px_120px_-60px_rgba(0,0,0,.9)]">
        <div className="flex items-center gap-3 h-[42px] px-[14px] border-b border-line bg-bg-1">
          <span className="flex gap-[7px]">
            <i className="w-[11px] h-[11px] rounded-full block bg-line-3 not-italic" />
            <i className="w-[11px] h-[11px] rounded-full block bg-line-3 not-italic" />
            <i className="w-[11px] h-[11px] rounded-full block bg-line-3 not-italic" />
          </span>
          <span className="console-bar-ttl font-mono text-[12.5px] text-muted inline-flex items-center gap-2">
            rte <span className="text-faint">/</span> acme-api <span className="text-faint">-</span> dev workspace
          </span>
          <span className={classNames(
            "console-run-badge ml-auto font-mono text-[11.5px] inline-flex items-center gap-[7px] px-[10px] py-1 transition-[background,border-color,color] duration-500",
            badge.colorClass
          )}>
            <span className={classNames("w-[6px] h-[6px] rounded-full flex-none transition-[background] duration-500", badge.dotClass)} />
            {badge.label}
          </span>
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Toggle workspace sidebar"
            className={classNames(
              "console-sidebar-btn items-center gap-[6px] font-mono text-[11.5px] px-[10px] py-1 border rounded-[6px] flex-shrink-0 ml-[10px]",
              "transition-[background,color,border-color] duration-[140ms] [transition-timing-function:var(--ease)]",
              sidebarOpen
                ? "text-accent-lt border-accent-dim bg-accent-dim"
                : "text-subtle border-line-2 hover:bg-surface-2 hover:text-muted hover:border-line-3"
            )}
          >
            <svg width="13" height="11" viewBox="0 0 13 11" fill="none" aria-hidden="true">
              <rect y="0" width="13" height="1.5" rx=".75" fill="currentColor"/>
              <rect y="4.75" width="13" height="1.5" rx=".75" fill="currentColor"/>
              <rect y="9.5" width="13" height="1.5" rx=".75" fill="currentColor"/>
            </svg>
            <span>{sidebarOpen ? "hide" : "sidebar"}</span>
          </button>
        </div>

        <div className={classNames(
          "console-body-mobile grid min-h-[340px] max-[880px]:grid-cols-1",
          sidebarOpen ? "sidebar-open grid-cols-[236px_1fr]" : "grid-cols-[236px_1fr]"
        )}>
          <ConsoleSidebar
            activeView={activeView}
            onSelect={inspectView}
            statuses={serviceStatuses}
            restarting={restarting}
            onRestart={restartService}
            onStop={stopService}
          />
          <ConsoleMain
            activeView={activeView}
            onBack={resetView}
            shownLines={shownLines}
            typingHtml={typingHtml}
            animDone={animDone}
            statuses={serviceStatuses}
            restarting={restarting}
            onRestart={restartService}
          />
        </div>

        <div className="flex items-center gap-4 h-[36px] px-4 border-t border-line bg-bg-1 font-mono text-[11.5px] text-subtle">
          <span className="inline-flex items-center gap-[7px]"><b className="text-muted font-medium">env</b> .robtic/dev</span>
          <span className="console-foot-runtime inline-flex items-center gap-[7px] max-[760px]:hidden"><b className="text-muted font-medium">runtime</b> rte 0.1.0</span>
          <span className="ml-auto" />
          <span className="inline-flex items-center gap-[7px]">
            {animDone ? "ready in" : "running"}{" "}
            <b className={classNames("font-medium tabular-nums", animDone ? "text-muted" : "text-green")}>{readyTime}</b>
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="pt-24">
      <div className="wrap">
        <div className="reveal">
          <span className="font-mono text-[12.5px] tracking-[.1em] uppercase text-subtle inline-flex items-center gap-[11px]">
            <span className="w-[7px] h-[7px] rounded-full bg-accent" />
            Local-first runtime orchestration
          </span>
          <h1 className="text-[clamp(40px,6vw,72px)] font-semibold leading-[.98] tracking-[-0.04em] mt-[26px] max-w-[14ch]">
            The operational layer <em className="not-italic text-subtle">for developers</em>
          </h1>
          <p className="text-[19px] text-muted mt-[26px] max-w-[540px] leading-[1.55] max-[760px]:text-[17px]">
            Robtic runs your runtimes, environments, and workspaces from one place - coordinating the tools you already use instead of replacing them.
          </p>
          <div className="flex items-center gap-[18px] mt-[30px] flex-wrap font-mono text-[12.5px] text-subtle">
            {heroMeta.map((item, i) => (
              <span key={item.label} className="inline-flex items-center gap-2">
                <Icon name={item.icon} className="w-[14px] h-[14px] text-muted" />
                {item.label}
                {i < heroMeta.length - 1 ? <span className="w-px h-[13px] bg-line-2" /> : null}
              </span>
            ))}
          </div>
        </div>
        <HeroConsole />
      </div>
    </section>
  );
}
