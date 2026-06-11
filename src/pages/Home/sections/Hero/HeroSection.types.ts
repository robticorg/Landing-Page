import type { ConsoleView } from "../../HomePage.types";

export type ServiceStatus = "pending" | "running" | "error";

export const SERVICE_IDS = ["postgres", "redis", "api", "web"] as const;

export type ServiceId = (typeof SERVICE_IDS)[number];

export type ServiceActivation = {
  id: ServiceId;
  okLine: string;
  errLine: string;
};

export type ErrorView = Pick<ConsoleView, "crumb" | "lines"> & {
  lines: string[];
};

export type ConsoleBadgeState = {
  label: string;
  colorClass: string;
  dotClass: string;
};
