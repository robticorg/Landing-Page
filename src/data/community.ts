import type { IconName } from "../icons/icons.data";

export const communityStats: Array<{ icon: IconName; label: string; value: string; summary: string }> = [
  {
    icon: "discord",
    label: "Discord",
    value: "Open",
    summary: "Roadmap, support, and early access",
  },
  {
    icon: "github",
    label: "Open source",
    value: "Public",
    summary: "Security-critical components, in the open",
  },
];
