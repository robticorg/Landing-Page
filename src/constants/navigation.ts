import { routes } from "./routes";

export const SOON_MESSAGE = "Under development - join the Discord for updates.";

export type NavigationLink = {
  label: string;
  href?: string;
  soon?: true;
};

export const navigationItems: NavigationLink[] = [
  { label: "System", href: routes.system },
  { label: "Docs", soon: true },
  { label: "Community", href: routes.community },
  { label: "Roadmap", soon: true },
  { label: "About", soon: true },
] ;

export const footerColumns: Array<{ title: string; links: NavigationLink[] }> = [
  {
    title: "Resources",
    links: [{ label: "Community", href: routes.community }, { label: "Status", soon: true }],
  },
  {
    title: "Company",
    links: [{ label: "About", soon: true }, { label: "Contact", soon: true }],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: routes.privacy },
      { label: "Terms of Service", href: routes.terms },
    ],
  },
];
