import type { ConsoleSidebarItem, ConsoleView, ReleaseItem, TicketRow } from "./HomePage.types";

export const heroMeta = [
  { icon: "desktop", label: "Runs locally" },
  { icon: "node", label: "Open ecosystem" },
  { icon: "shield", label: "Built for long-term support" },
] as const;

export const consoleSidebar: Record<"services" | "workspace", ConsoleSidebarItem[]> = {
  services: [
    { view: "postgres", label: "postgres", port: ":5432" },
    { view: "redis", label: "redis", port: ":6379" },
    { view: "api", label: "api:dev", port: ":3000" },
    { view: "web", label: "web:dev", port: ":5173" },
  ],
  workspace: [
    { view: "robtic", label: ".robtic", directory: true },
    { view: "apps", label: "apps", directory: true },
    { label: "workspace.toml", file: true },
    { label: "compose.yml", file: true },
  ],
};

export const terminalLines = [
  '<span class="t-pr">$</span> <span class="t-cmd">rtc</span> <span class="t-fl">open .</span>',
  '<span class="t-dim">  detected workspace</span> <span class="t-cmd">.robtic/dev</span> <span class="t-dim">- 2 apps - 2 services</span>',
  "",
  '<span class="t-pr">$</span> <span class="t-cmd">rtc</span> <span class="t-fl">workspace start dev</span>',
  '<span class="t-ok">  ok</span> <span class="t-dim">postgres ready</span>      <span class="t-dim">:5432</span>',
  '<span class="t-ok">  ok</span> <span class="t-dim">redis ready</span>         <span class="t-dim">:6379</span>',
  '<span class="t-ok">  ok</span> <span class="t-dim">api:dev listening</span>   <span class="t-dim">:3000</span>',
  '<span class="t-ok">  ok</span> <span class="t-dim">web:dev listening</span>   <span class="t-dim">:5173</span>',
  "",
  '<span class="t-ok">  live</span> <span class="t-cmd">workspace ready</span> <span class="t-dim">- 4/4 services - env loaded - 0:48</span>',
  "",
  '<span class="t-dim">  tip: click a service or folder in the sidebar to inspect it</span>',
];

export const consoleViews: Record<Exclude<keyof typeof consoleSidebar, never> | string, ConsoleView> = {
  postgres: {
    crumb: "postgres :5432 / public.tickets",
    rows: [
      { id: "4821", subject: "Onboarding flow feedback", status: "open", created: "2m ago" },
      { id: "4820", subject: "Partnership request", status: "in_progress", created: "14m ago" },
      { id: "4819", subject: "Slash command timeout", status: "in_progress", created: "1h ago" },
      { id: "4817", subject: "Ticket transcripts", status: "closed", created: "3h ago" },
    ],
  },
  redis: {
    crumb: "redis :6379 / keyspace",
    lines: [
      '<span class="t-cmd">session:8f2a1c</span>   <span class="t-dim">string</span>   <span class="t-dim">ttl 3600s</span>',
      '<span class="t-cmd">ratelimit:api</span>   <span class="t-dim">counter</span>  <span class="t-dim">ttl 60s</span>',
      '<span class="t-cmd">cache:tickets</span>   <span class="t-dim">hash</span>     <span class="t-dim">ttl 300s</span>',
      '<span class="t-cmd">queue:webhooks</span>  <span class="t-dim">list</span>     <span class="t-dim">len 3</span>',
    ],
  },
  api: {
    crumb: "api:dev :3000 / request log",
    lines: [
      '<span class="t-fl">GET </span>  <span class="t-cmd">/v1/health</span>          <span class="t-ok">200</span>  <span class="t-dim">4ms</span>',
      '<span class="t-fl">POST</span>  <span class="t-cmd">/v1/auth/session</span>    <span class="t-ok">201</span>  <span class="t-dim">31ms</span>',
      '<span class="t-fl">GET </span>  <span class="t-cmd">/v1/tickets</span>         <span class="t-ok">200</span>  <span class="t-dim">12ms</span>',
      '<span class="t-fl">POST</span>  <span class="t-cmd">/v1/tickets</span>         <span class="t-ok">201</span>  <span class="t-dim">22ms</span>',
      '<span class="t-fl">GET </span>  <span class="t-cmd">/v1/tickets/4821</span>    <span class="t-ok">200</span>  <span class="t-dim">6ms</span>',
    ],
  },
  web: {
    crumb: "web:dev :5173 / vite",
    lines: [
      '<span class="t-ok">VITE</span> <span class="t-dim">v5.2.0</span>  ready in <span class="t-cmd">412 ms</span>',
      "",
      '<span class="t-dim">Local:</span>    <span class="t-fl">http://localhost:5173</span>',
      '<span class="t-dim">modules:</span>  <span class="t-cmd">248</span> transformed',
      '<span class="t-dim">hmr:</span>      <span class="t-cmd">/src/App.tsx</span> updated',
    ],
  },
  robtic: {
    crumb: "workspace / .robtic",
    tree: [
      { name: " workspace.toml", meta: "1.2 kb" },
      { name: " dev.env", meta: "480 b" },
      { name: " services.toml", meta: "764 b" },
      { name: " cache", directory: true, meta: "18 obj" },
    ],
  },
  apps: {
    crumb: "workspace / apps",
    tree: [
      { name: " api", directory: true, meta: "node-service" },
      { name: " web", directory: true, meta: "vite-react" },
      { name: " README.md", meta: "2.1 kb" },
    ],
  },
};

export const principles = [
  ["01", "Reduce complexity", "Compress multi-step developer workflows into a handful of explicit commands - without the overhead of orchestrating eight tools by hand."],
  ["02", "Local-first", "Everything runs on your machine. Offline-capable by design; your runtime never depends on someone else's cloud being up."],
  ["03", "Open ecosystem", "Coordinate the tools developers already trust - GitHub, Docker, VS Code - instead of replacing them. Adopt what helps, change nothing else."],
  ["04", "Trust before features", "Every command is shown before it runs. Predictable releases over shipping fast. Infrastructure you can still rely on in five years."],
] as const;

export const ltsPoints = [
  "Predictable, phased releases",
  "Designated long-term support versions",
  "Stable upgrade paths - no rewrites",
  "Backward compatibility wherever possible",
  "Public, transparent roadmap",
];

export const releases: ReleaseItem[] = [
  { version: "v0.1.0", summary: "Ticket Bot - runtime foundations", tag: "current", className: "current" },
  { version: "v0.2.0", summary: "RTC toolchain - public alpha", tag: "next" },
  { version: "v0.5.0", summary: "RTE workspaces - beta", tag: "planned" },
  { version: "v1.0.0", summary: "First long-term support line", tag: "LTS", className: "lts" },
];

export const workflowBefore = [
  "clone from GitHub",
  "start Docker Desktop",
  "terminal 1 - backend",
  "terminal 2 - frontend",
  "terminal 3 - logs",
  "copy .env by hand",
  "ask your team for values",
  "run setup shell scripts",
];

export const workflowAfter = ["rtc clone acme-api", "rtc open .", "rtc workspace start dev"];

export const workflowTerminal = [
  '<span class="t-cm"># source control stays with GitHub - Robtic picks up after clone</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">git clone</span> <span class="t-fl">git@github.com:acme/api.git</span>',
  "",
  '<span class="t-cm"># everything after the clone is one toolchain</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">rtc login</span>                <span class="t-dim"># authenticate once</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">rtc open</span> <span class="t-fl">.</span>                 <span class="t-dim"># detect the .robtic/ workspace</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">rtc workspace start</span> <span class="t-fl">dev</span>    <span class="t-dim"># services, env, terminals</span>',
  "",
  '<span class="t-ok">ok</span> <span class="t-dim">postgres, redis up - backend + frontend running - env loaded</span>',
  '<span class="t-ok">ok</span> <span class="t-cmd">workspace ready</span> <span class="t-dim">- coding in under 60 seconds</span>',
];

export const docsCode = [
  '<span class="t-cm"># 1 - authenticate once</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">rtc login</span>',
  "",
  '<span class="t-cm"># 2 - open the cloned project</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">rtc open</span> <span class="t-fl">.</span>',
  "",
  '<span class="t-cm"># 3 - bring the workspace up</span>',
  '<span class="t-pr">$</span> <span class="t-cmd">rtc workspace start</span> <span class="t-fl">dev</span>',
];

export const ticketRows: TicketRow[] = [
  { id: "#4821", subject: "Onboarding flow feedback", user: "RoBo", label: "Open", statusClass: "open" },
  { id: "#4820", subject: "Partnership request", user: "Edu2rdo", label: "In progress", statusClass: "prog" },
  { id: "#4819", subject: "Slash command timeout", user: "Raouf", label: "In progress", statusClass: "prog" },
  { id: "#4817", subject: "Request: ticket transcripts", user: "Fenz", label: "Closed", statusClass: "closed" },
];
