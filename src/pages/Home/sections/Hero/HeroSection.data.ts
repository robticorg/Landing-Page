import { terminalLines } from "../../HomePage.data";
import type { ErrorView, ServiceActivation } from "./HeroSection.types";

export { consoleSidebar, consoleViews, heroMeta, terminalLines } from "../../HomePage.data";

export const SERVICE_ACTIVATIONS: ReadonlyArray<ServiceActivation> = [
  {
    id: "postgres",
    okLine: terminalLines[4],
    errLine: '<span class="t-er">  err</span> <span class="t-dim">postgres &mdash; connection refused</span>   <span class="t-dim">:5432</span>',
  },
  {
    id: "redis",
    okLine: terminalLines[5],
    errLine: '<span class="t-er">  err</span> <span class="t-dim">redis &mdash; peer closed the socket</span>    <span class="t-dim">:6379</span>',
  },
  {
    id: "api",
    okLine: terminalLines[6],
    errLine: '<span class="t-er">  err</span> <span class="t-dim">api:dev &mdash; address already in use</span>  <span class="t-dim">:3000</span>',
  },
  {
    id: "web",
    okLine: terminalLines[7],
    errLine: '<span class="t-er">  err</span> <span class="t-dim">web:dev &mdash; build failed (TS2322)</span>   <span class="t-dim">:5173</span>',
  },
];

export const errorViews: Record<string, ErrorView> = {
  postgres: {
    crumb: "postgres :5432 / error",
    lines: [
      '<span class="t-er">FATAL</span>  <span class="t-cmd">connection refused</span>',
      '<span class="t-dim">  host     </span><span class="t-cmd">localhost:5432</span>',
      '<span class="t-dim">  cause    </span><span class="t-er">ECONNREFUSED &mdash; container exited unexpectedly</span>',
      '<span class="t-dim">  attempts </span><span class="t-cmd">3</span>  <span class="t-dim">last: 12s ago</span>',
      "",
      '<span class="t-dim">  &rarr; restart with </span><span class="t-cmd">rte service restart postgres</span>',
    ],
  },
  redis: {
    crumb: "redis :6379 / error",
    lines: [
      '<span class="t-er">ERROR</span>  <span class="t-cmd">connection lost</span>',
      '<span class="t-dim">  host     </span><span class="t-cmd">localhost:6379</span>',
      '<span class="t-dim">  cause    </span><span class="t-er">ECONNRESET &mdash; peer closed the socket</span>',
      '<span class="t-dim">  uptime   </span><span class="t-cmd">4m 12s</span>  <span class="t-dim">before drop</span>',
      "",
      '<span class="t-dim">  &rarr; restart with </span><span class="t-cmd">rte service restart redis</span>',
    ],
  },
  api: {
    crumb: "api:dev :3000 / error",
    lines: [
      '<span class="t-er">ERROR</span>  <span class="t-cmd">process exited with code 1</span>',
      '<span class="t-dim">  port     </span><span class="t-cmd">:3000</span>',
      '<span class="t-dim">  cause    </span><span class="t-er">EADDRINUSE &mdash; address already in use</span>',
      '<span class="t-dim">  pid      </span><span class="t-cmd">&mdash;</span>  <span class="t-dim">process terminated</span>',
      "",
      '<span class="t-dim">  &rarr; restart with </span><span class="t-cmd">rte service restart api</span>',
    ],
  },
  web: {
    crumb: "web:dev :5173 / error",
    lines: [
      '<span class="t-er">ERROR</span>  <span class="t-cmd">vite build failed</span>',
      '<span class="t-dim">  file     </span><span class="t-cmd">src/App.tsx:14:7</span>',
      '<span class="t-dim">  cause    </span><span class="t-er">TS2322 &mdash; type \'string\' not assignable to \'number\'</span>',
      '<span class="t-dim">  warnings </span><span class="t-cmd">2</span>  <span class="t-dim">errors 1</span>',
      "",
      '<span class="t-dim">  &rarr; restart with </span><span class="t-cmd">rte service restart web</span>',
    ],
  },
};
