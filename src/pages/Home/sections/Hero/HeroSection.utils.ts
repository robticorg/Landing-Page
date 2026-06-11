import type { ConsoleBadgeState, ServiceStatus } from "./HeroSection.types";

export function buildReadyLine(okCount: number, errCount: number, timeStr: string): string {
  if (errCount === 0) {
    return `<span class="t-ok">  live</span> <span class="t-cmd">workspace ready</span> <span class="t-dim">- ${okCount}/4 services - env loaded - ${timeStr}</span>`;
  }
  return `<span class="t-wn">  warn</span> <span class="t-cmd">workspace ready</span> <span class="t-dim">- ${okCount}/4 services - ${errCount} failed - ${timeStr}</span>`;
}

export function clipHtml(html: string, n: number): string {
  let visible = 0;
  let i = 0;
  let result = "";
  const openTags: string[] = [];

  while (i < html.length && visible < n) {
    if (html[i] === "<") {
      const end = html.indexOf(">", i);
      const tag = html.slice(i, end + 1);
      result += tag;
      if (!tag.startsWith("</")) {
        const tagName = tag.slice(1).split(/[\s>]/)[0];
        openTags.push(tagName);
      } else {
        openTags.pop();
      }
      i = end + 1;
    } else if (html[i] === "&") {
      const end = html.indexOf(";", i);
      result += html.slice(i, end + 1);
      visible++;
      i = end + 1;
    } else {
      result += html[i];
      visible++;
      i++;
    }
  }

  while (openTags.length > 0) result += `</${openTags.pop()}>`;
  return result;
}

export function getConsoleBadgeState(statuses: Record<string, ServiceStatus>): ConsoleBadgeState {
  const pendingCount = Object.values(statuses).filter(s => s === "pending").length;
  const runningCount = Object.values(statuses).filter(s => s === "running").length;
  const errorCount = Object.values(statuses).filter(s => s === "error").length;

  if (pendingCount === 4) {
    return {
      label: "starting...",
      colorClass: "text-faint",
      dotClass: "bg-faint",
    };
  }

  if (errorCount >= 2) {
    return {
      label: `${runningCount}/4 - ${errorCount} errors`,
      colorClass: "text-red",
      dotClass: "bg-red red-glow",
    };
  }

  if (errorCount === 1) {
    return {
      label: `${runningCount}/4 - 1 error`,
      colorClass: "text-amber",
      dotClass: "bg-amber amber-glow",
    };
  }

  return {
    label: `running - ${runningCount}/4 services`,
    colorClass: "text-green",
    dotClass: "bg-green live-glow",
  };
}
