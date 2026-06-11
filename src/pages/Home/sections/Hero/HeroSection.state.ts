import { useEffect, useRef, useState } from "react";
import type { ConsoleViewId } from "../../HomePage.types";
import { SERVICE_ACTIVATIONS, terminalLines } from "./HeroSection.data";
import { SERVICE_IDS, type ServiceStatus } from "./HeroSection.types";
import { buildReadyLine, clipHtml, getConsoleBadgeState } from "./HeroSection.utils";

export function useHeroConsoleState() {
  const [activeView, setActiveView] = useState<ConsoleViewId>("terminal");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [targetSeconds] = useState(() => 20 + Math.floor(Math.random() * 29));
  const [elapsed, setElapsed] = useState(0);
  const [shownLines, setShownLines] = useState<string[]>([]);
  const [typingHtml, setTypingHtml] = useState<string | null>(null);
  const [animDone, setAnimDone] = useState(false);
  const [errorOutcomes] = useState<Set<string>>(() => {
    const roll = Math.random();
    const errorCount = roll < 0.5 ? 0 : roll < 0.82 ? 1 : 2;
    const ids = [...SERVICE_IDS] as string[];
    ids.sort(() => Math.random() - 0.5);
    return new Set(ids.slice(0, errorCount));
  });
  const [serviceStatuses, setServiceStatuses] = useState<Record<string, ServiceStatus>>(
    () => Object.fromEntries(SERVICE_IDS.map(id => [id, "pending" as ServiceStatus]))
  );
  const [restarting, setRestarting] = useState<Set<string>>(new Set());
  const restartTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    return () => {
      restartTimers.current.forEach(clearTimeout);
    };
  }, []);

  const restartService = (id: string) => {
    if (restartTimers.current.has(id)) clearTimeout(restartTimers.current.get(id)!);
    setRestarting(prev => new Set([...prev, id]));
    const delay = 1800 + Math.random() * 1400;
    const timer = setTimeout(() => {
      setServiceStatuses(prev => ({ ...prev, [id]: "running" }));
      setRestarting(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      restartTimers.current.delete(id);
    }, delay);
    restartTimers.current.set(id, timer);
  };

  const stopService = (id: string) => {
    setServiceStatuses(prev => ({ ...prev, [id]: "error" }));
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetTimeStr = `0:${String(targetSeconds).padStart(2, "0")}`;
    const finalOk = SERVICE_IDS.filter(id => !errorOutcomes.has(id)).length;
    const finalErr = errorOutcomes.size;
    const readyLine = buildReadyLine(finalOk, finalErr, targetTimeStr);

    if (reduced) {
      setShownLines([
        terminalLines[0], terminalLines[1], terminalLines[2], terminalLines[3],
        ...SERVICE_ACTIVATIONS.map(({ id, okLine, errLine }) => errorOutcomes.has(id) ? errLine : okLine),
        terminalLines[8],
        readyLine,
        terminalLines[10],
      ]);
      setServiceStatuses(Object.fromEntries(
        SERVICE_IDS.map(id => [id, errorOutcomes.has(id) ? "error" : "running"])
      ) as Record<string, ServiceStatus>);
      setAnimDone(true);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    const CMD1 = terminalLines[0];
    const CMD2 = terminalLines[3];
    const CMD1_LEN = 12;
    const CMD2_LEN = 25;
    const CHAR_DELAY = 75;
    const INIT_DELAY = 300;

    for (let c = 1; c <= CMD1_LEN; c++) {
      timers.push(setTimeout(() => setTypingHtml(clipHtml(CMD1, c)), INIT_DELAY + (c - 1) * CHAR_DELAY));
    }
    const cmd1End = INIT_DELAY + CMD1_LEN * CHAR_DELAY;
    timers.push(setTimeout(() => { setShownLines([CMD1]); setTypingHtml(null); }, cmd1End));

    const line1At = cmd1End + 200;
    timers.push(setTimeout(() => setShownLines(prev => [...prev, terminalLines[1]]), line1At));
    const line2At = line1At + 120;
    timers.push(setTimeout(() => setShownLines(prev => [...prev, terminalLines[2]]), line2At));

    const cmd2Start = line2At + 220;
    for (let c = 1; c <= CMD2_LEN; c++) {
      timers.push(setTimeout(() => setTypingHtml(clipHtml(CMD2, c)), cmd2Start + (c - 1) * CHAR_DELAY));
    }
    const cmd2End = cmd2Start + CMD2_LEN * CHAR_DELAY;
    timers.push(setTimeout(() => { setShownLines(prev => [...prev, CMD2]); setTypingHtml(null); }, cmd2End));

    const svcStart = cmd2End + 300;
    const available = targetSeconds * 1000 - 400 - svcStart;
    const svcInterval = Math.max(350, available / SERVICE_ACTIVATIONS.length);

    SERVICE_ACTIVATIONS.forEach(({ id, okLine, errLine }, i) => {
      const isError = errorOutcomes.has(id);
      const line = isError ? errLine : okLine;
      const status: ServiceStatus = isError ? "error" : "running";
      timers.push(setTimeout(() => {
        setShownLines(prev => [...prev, line]);
        setServiceStatuses(prev => ({ ...prev, [id]: status }));
      }, svcStart + i * svcInterval));
    });

    const emptyAt = svcStart + SERVICE_ACTIVATIONS.length * svcInterval;
    timers.push(setTimeout(() => setShownLines(prev => [...prev, terminalLines[8]]), emptyAt));

    timers.push(setTimeout(() => {
      setShownLines(prev => [...prev, readyLine, terminalLines[10]]);
      setAnimDone(true);
    }, targetSeconds * 1000));

    return () => timers.forEach(clearTimeout);
  }, [targetSeconds, errorOutcomes]);

  useEffect(() => {
    if (animDone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setElapsed(value => value + 1), 1000);
    return () => clearTimeout(timer);
  }, [elapsed, animDone]);

  return {
    activeView,
    inspectView: setActiveView,
    resetView: () => setActiveView("terminal"),
    sidebarOpen,
    toggleSidebar: () => setSidebarOpen(v => !v),
    shownLines,
    typingHtml,
    animDone,
    serviceStatuses,
    restarting,
    restartService,
    stopService,
    readyTime: `0:${String(animDone ? targetSeconds : elapsed).padStart(2, "0")}`,
    badge: getConsoleBadgeState(serviceStatuses),
  };
}
