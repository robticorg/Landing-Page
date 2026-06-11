import type { SVGProps } from "react";
import type { IconName } from "./icons.data";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
};

export function Icon({ name, ...props }: IconProps) {
  const common = { viewBox: "0 0 24 24", ...props };

  switch (name) {
    case "discord":
      return <svg {...common} fill="currentColor"><path d="M19.5 5.6A16 16 0 0015.5 4l-.25.5a12 12 0 014 1.9 13.5 13.5 0 00-12.5 0 12 12 0 014-1.9L10.5 4A16 16 0 006.5 5.6C4 9.3 3.3 12.9 3.6 16.4a16 16 0 004.9 2.5l.6-.9c-.8-.3-1.5-.7-2.2-1.2l.5-.4a11.5 11.5 0 0010 0l.5.4c-.7.5-1.4.9-2.2 1.2l.6.9a16 16 0 004.9-2.5c.4-4-.8-7.6-2.2-10.8zM9.3 14.3c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6zm5.4 0c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6z" /></svg>;
    case "github":
      return <svg {...common} fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z" /></svg>;
    case "reddit":
      return <svg {...common} fill="currentColor"><path d="M22 12c0-1.1-.9-2-2-2-.52 0-1 .2-1.36.54-1.33-.92-3.12-1.5-5.1-1.57l.92-2.9 2.43.57c.02.78.66 1.4 1.45 1.4.8 0 1.45-.66 1.45-1.46S19.59 5 18.79 5c-.55 0-1.03.32-1.27.78l-2.73-.64a.5.5 0 00-.6.34l-1.13 3.57c-2.04.04-3.88.61-5.24 1.55A1.97 1.97 0 006.5 10c-1.1 0-2 .9-2 2 0 .73.4 1.36 1 1.7-.03.18-.05.36-.05.55 0 2.8 3.36 5.05 7.5 5.05s7.5-2.25 7.5-5.05c0-.18-.02-.36-.05-.53.62-.34 1.05-.99 1.05-1.74zM8.5 13.2c0-.72.58-1.3 1.3-1.3.71 0 1.29.58 1.29 1.3 0 .71-.58 1.29-1.3 1.29-.71 0-1.29-.58-1.29-1.3zm6.97 3.3c-.85.85-2.48.92-2.96.92-.48 0-2.11-.07-2.96-.92a.32.32 0 01.45-.45c.54.54 1.69.73 2.51.73.82 0 1.97-.19 2.51-.73a.32.32 0 01.45 0c.12.12.12.33 0 .45zm-.18-2c-.72 0-1.3-.58-1.3-1.3 0-.71.58-1.29 1.3-1.29.71 0 1.29.58 1.29 1.3 0 .71-.58 1.29-1.3 1.29z" /></svg>;
    case "youtube":
      return <svg {...common} fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 00-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.83.43A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.77 1.77C5.75 19 12 19 12 19s6.25 0 7.83-.43a2.5 2.5 0 001.77-1.77A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3-5.2 3z" /></svg>;
    case "docker":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><rect x="3" y="10.5" width="2.6" height="2.6" /><rect x="6.2" y="10.5" width="2.6" height="2.6" /><rect x="9.4" y="10.5" width="2.6" height="2.6" /><rect x="12.6" y="10.5" width="2.6" height="2.6" /><rect x="6.2" y="7.4" width="2.6" height="2.6" /><rect x="9.4" y="7.4" width="2.6" height="2.6" /><path d="M2 13.8h14c0 2.8-1.9 4.7-5.2 4.7H7.6c-2.8 0-5.6-1.9-5.6-5.2z" fill="currentColor" stroke="none" opacity=".5" /><path d="M16.5 9.8c.7-.5 1.5-.4 1.9.2.5-.4 1.3-.3 1.6.4" /></svg>;
    case "vscode":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3l4 2v14l-4 2-9-7 9-7z" /><path d="M16 3v18M16 12L7 5v14l9-7z" opacity=".55" /></svg>;
    case "postgres":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6" /><path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" /></svg>;
    case "typescript":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="3" /><text x="12" y="16" fontFamily="Geist Mono, monospace" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="currentColor" stroke="none">TS</text></svg>;
    case "node":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M12 2.5l8 4.6v9.8L12 21.5 4 16.9V7.1z" /></svg>;
    case "react":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="9.5" ry="3.6" /><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)" /></svg>;
    case "desktop":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg>;
    case "shield":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
    case "folder":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>;
    case "file":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 3v5h5" /><path d="M6 3h8l5 5v12a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" /></svg>;
    case "search":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>;
    case "alert":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" /></svg>;
    case "info":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 16v-4M12 8h.01" /></svg>;
    case "spark":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" /></svg>;
    case "check":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4L19 6" /></svg>;
    case "x":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>;
  }
}
