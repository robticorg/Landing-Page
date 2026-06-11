export type ConsoleViewId = "terminal" | "postgres" | "redis" | "api" | "web" | "robtic" | "apps";

export type ConsoleSidebarItem = {
  view?: ConsoleViewId;
  label: string;
  port?: string;
  directory?: boolean;
  file?: boolean;
};

export type ConsoleView = {
  crumb: string;
  lines?: string[];
  rows?: Array<Record<string, string>>;
  tree?: Array<{ name: string; directory?: boolean; meta?: string }>;
};

export type ProductSurface =
  | { kind: "terminal"; html: string }
  | { kind: "service"; name: string; meta: string }
  | { kind: "tree"; name: string; directory?: boolean; meta?: string };

export type ProductCell = {
  className: string;
  name: string;
  index: string;
  role: string;
  status: string;
  experimental?: boolean;
  description: string;
  surface: ProductSurface[];
};

export type TicketRow = {
  id: string;
  subject: string;
  user: string;
  label: string;
  statusClass: "open" | "prog" | "closed";
};

export type ReleaseItem = {
  version: string;
  summary: string;
  tag: string;
  className?: string;
};
