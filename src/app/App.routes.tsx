import { HomePage } from "../pages/Home/HomePage";
import { LegalPage } from "../pages/Legal/LegalPage";
import { legalPages } from "../pages/Legal/LegalPage.data";

export function AppRoutes() {
  const path = window.location.pathname.toLowerCase();

  if (path === "/privacy") {
    return <LegalPage page={legalPages.privacy} />;
  }

  if (path === "/terms") {
    return <LegalPage page={legalPages.terms} />;
  }

  return <HomePage />;
}
