import type { ProductCell } from "../pages/Home/HomePage.types";

export const productCells: ProductCell[] = [
  {
    className: "cell-rtc",
    name: "RTC",
    index: "01",
    role: "Developer toolchain",
    status: "In development",
    description: "Create projects, install modules, and drive the whole project lifecycle from one CLI.",
    surface: [
      { kind: "terminal", html: '<span class="t-pr">$</span> <span class="t-cmd">rtc create</span> <span class="t-fl">acme-api</span> <span class="t-dim">--template node-service</span>' },
      { kind: "terminal", html: '<span class="t-ok">  ok</span> <span class="t-dim">scaffolded - 14 files - git initialized</span>' },
      { kind: "terminal", html: '<span class="t-pr">$</span> <span class="t-cmd">rtc install</span> <span class="t-fl">@robtic/auth</span>' },
      { kind: "terminal", html: '<span class="t-ok">  ok</span> <span class="t-dim">module linked into workspace</span>' },
    ],
  },
  {
    className: "cell-rte",
    name: "RTE",
    index: "02",
    role: "Runtime environment",
    status: "Alpha planning",
    description: "Local-first orchestration for services, terminals, and workspaces.",
    surface: [
      { kind: "service", name: "postgres", meta: ":5432" },
      { kind: "service", name: "redis", meta: ":6379" },
      { kind: "service", name: "api:dev", meta: ":3000" },
      { kind: "service", name: "web:dev", meta: ":5173" },
    ],
  },
  {
    className: "cell-rds",
    name: "RDS",
    index: "03",
    role: "Data store",
    status: "Experimental",
    experimental: true,
    description: "A lightweight storage layer for small apps and prototypes.",
    surface: [
      { kind: "tree", name: " acme-api", directory: true },
      { kind: "tree", name: " uploads", directory: true, meta: "12 obj" },
      { kind: "tree", name: " config.json", meta: "1.4 kb" },
      { kind: "tree", name: " cache.bin", meta: "88 kb" },
    ],
  },
  {
    className: "cell-gw",
    name: "Gateway",
    index: "04",
    role: "Platform services",
    status: "In development",
    description: "Identity, sessions, routing, and module distribution - the services that hold the ecosystem together.",
    surface: [
      { kind: "service", name: "auth.session", meta: "200 - 12ms" },
      { kind: "service", name: "registry.fetch", meta: "200 - 31ms" },
      { kind: "service", name: "gateway.route", meta: "200 - 4ms" },
    ],
  },
];
